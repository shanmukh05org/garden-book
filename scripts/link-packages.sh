#!/bin/bash
set -e

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

log() { echo -e "${BLUE}[INFO]${NC} $1"; }
success() { echo -e "${GREEN}[SUCCESS]${NC} $1"; }
warn() { echo -e "${YELLOW}[WARNING]${NC} $1"; }
error() { echo -e "${RED}[ERROR]${NC} $1"; }

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

cd "$PROJECT_ROOT"

if ! command -v jq >/dev/null 2>&1; then
  warn "jq not found. Install jq for best results. Falling back to node."
fi

pkg_name() {
  if command -v jq >/dev/null 2>&1; then
    jq -r .name package.json
  else
    node -p "require('./package.json').name" 2>/dev/null || echo ""
  fi
}

usage() {
  echo "Usage: $0 link|unlink [target_project_dir]"
  echo
  echo "Examples:"
  echo "  $0 link             # build + link globally"
  echo "  $0 link ../my-app   # also link inside target app"
  echo "  $0 unlink ../my-app # unlink from target and global"
}

add_dep() {
  local file="$1" name="$2" path="$3"
  if command -v jq >/dev/null 2>&1; then
    jq --arg n "$name" --arg p "$path" \
      '.dependencies = (.dependencies // {}) | .dependencies[$n] = $p' \
      "$file" > "$file.tmp" && mv "$file.tmp" "$file"
  else
    node - <<EOF
const fs=require("fs"),f="$file",j=require(f);
j.dependencies=j.dependencies||{};
j.dependencies["$name"]="$path";
fs.writeFileSync(f,JSON.stringify(j,null,2)+"\n");
EOF
  fi
}

remove_dep() {
  local file="$1" name="$2"
  if command -v jq >/dev/null 2>&1; then
    jq "if .dependencies then .dependencies |= with_entries(select(.key != \"$name\")) else . end" \
      "$file" > "$file.tmp" && mv "$file.tmp" "$file"
  else
    node - <<EOF
const fs=require("fs"),f="$file",j=require(f);
if(j.dependencies) delete j.dependencies["$name"];
fs.writeFileSync(f,JSON.stringify(j,null,2)+"\n");
EOF
  fi
}

link_here() {
  log "Building package..."
  yarn build
  log "Linking package globally..."
  yarn link
  success "Linked globally."
}

link_target() {
  local target="$1" name="$2"
  [ -z "$target" ] && return 0

  local real="$(cd "$target" 2>/dev/null && pwd -P || true)"
  [ -z "$real" ] && error "Invalid target: $target" && exit 1
  [ "$real" = "$PROJECT_ROOT" ] && warn "Skipping self-link." && return 0
  [ ! -f "$target/package.json" ] && error "No package.json in $target" && exit 1

  local backup="$target/package.json.gardenlink.backup"
  [ ! -f "$backup" ] && cp "$target/package.json" "$backup"

  log "Adding link:$PROJECT_ROOT for $name in $target"
  add_dep "$target/package.json" "$name" "link:$PROJECT_ROOT"

  (cd "$target" && yarn install)
  success "Linked in target."
}

unlink_here() {
  log "Unlinking globally..."
  yarn unlink 2>/dev/null || warn "Was not linked globally."
  success "Global unlink done."
}

unlink_target() {
  local target="$1" name="$2"
  [ -z "$target" ] && return 0

  local real="$(cd "$target" 2>/dev/null && pwd -P || true)"
  [ -z "$real" ] && warn "Invalid target: $target (skip)" && return 0
  [ "$real" = "$PROJECT_ROOT" ] && warn "Skipping self-unlink." && return 0
  [ ! -f "$target/package.json" ] && warn "No package.json in $target (skip)" && return 0

  local backup="$target/package.json.gardenlink.backup"
  if [ -f "$backup" ]; then
    log "Restoring package.json from backup"
    mv "$backup" "$target/package.json"
  else
    log "Removing $name from dependencies"
    remove_dep "$target/package.json" "$name"
  fi

  (cd "$target" && yarn install)
  success "Target unlink done."
}

CMD="$1"
TARGET="${2:-$(pwd)/../garden-kiosk}"
NAME="$(pkg_name)"

[ -z "$NAME" ] || [ "$NAME" = "null" ] && error "Could not determine package name" && exit 1

case "$CMD" in
  link)
    link_here
    link_target "$TARGET" "$NAME"
    success "Done."
    ;;
  unlink)
    unlink_target "$TARGET" "$NAME"
    unlink_here
    success "Done."
    ;;
  *)
    usage
    exit 1
    ;;
esac

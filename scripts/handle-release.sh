#!/bin/bash
set -e

COMMIT_EMAIL=$(git log -1 --pretty=format:'%ae')
COMMIT_NAME=$(git log -1 --pretty=format:'%an')

git fetch --tags
git fetch origin main:refs/remotes/origin/main

if [[ $1 == "beta" ]]; then
  VERSION_BUMP="prerelease"
  PRERELEASE_SUFFIX="beta"
else
  LAST_COMMIT_MSG=$(git log -1 --pretty=%B)

  if [[ $LAST_COMMIT_MSG == patch:* ]]; then
    VERSION_BUMP="patch"
  elif [[ $LAST_COMMIT_MSG == chore:* ]]; then
    VERSION_BUMP="patch"
  elif [[ $LAST_COMMIT_MSG == fix:* ]]; then
    VERSION_BUMP="minor"
  elif [[ $LAST_COMMIT_MSG == feat:* ]]; then
    VERSION_BUMP="major"
  else
    echo "Commit message does not match patch, chore, fix, or feat. Skipping publishing."
    exit 0
  fi
fi

echo "Version bump type detected: $VERSION_BUMP"

IS_PR=false
if [[ "$GITHUB_EVENT_NAME" == "issue_comment" ]]; then
  IS_PR=true
fi

PKG_NAME=$(jq -r .name package.json)
if [[ "$PKG_NAME" == "null" || -z "$PKG_NAME" ]]; then
  echo "Package name is missing in package.json. Exiting."
  exit 1
fi

increment_version() {
  VERSION=$1
  VERSION_TYPE=$2
  IFS='.' read -r -a VERSION_PARTS <<< "$VERSION"
  MAJOR=${VERSION_PARTS[0]}
  MINOR=${VERSION_PARTS[1]}
  PATCH=${VERSION_PARTS[2]}

  if [[ -z "$MAJOR" || -z "$MINOR" || -z "$PATCH" ]]; then
    echo "Invalid version number: $VERSION"
    exit 1
  fi

  case $VERSION_TYPE in
    "major") MAJOR=$((MAJOR + 1)); MINOR=0; PATCH=0 ;;
    "minor") MINOR=$((MINOR + 1)); PATCH=0 ;;
    "patch") PATCH=$((PATCH + 1)) ;;
    "prerelease")
      if [[ $VERSION =~ -beta\.[0-9]+$ ]]; then
        PRERELEASE_NUM=$(( ${VERSION##*-beta.} + 1 ))
      else
        PRERELEASE_NUM=0
      fi
      PRERELEASE="beta.${PRERELEASE_NUM}"
      ;;
    *) echo "Invalid version bump type: $VERSION_TYPE"; exit 1 ;;
  esac

  if [[ $VERSION_TYPE == "prerelease" ]]; then
    echo "${MAJOR}.${MINOR}.${PATCH}-${PRERELEASE}"
  else
    echo "${MAJOR}.${MINOR}.${PATCH}"
  fi
}
export -f increment_version

if [[ "$IS_PR" == "true" && -n "$PR_BRANCH" ]]; then
  git checkout $PR_BRANCH
else
  git checkout main
fi

yarn install
yarn run build

LATEST_STABLE_VERSION=$(npm view $PKG_NAME version || jq -r .version package.json)

if [[ "$VERSION_BUMP" == "prerelease" ]]; then
  BETA_PATTERN="${LATEST_STABLE_VERSION}-beta."

  LATEST_BETA_VERSION=$(npm view $PKG_NAME versions --json | jq -r '([.] | flatten | map(select(contains("'"$BETA_PATTERN"'"))) | last)')

  if [[ -n "$LATEST_BETA_VERSION" && "$LATEST_BETA_VERSION" != "null" ]]; then
      BETA_NUMBER=$(echo "$LATEST_BETA_VERSION" | sed -E "s/.*-beta\.([0-9]+)$/\1/")
      NEW_BETA_NUMBER=$((BETA_NUMBER + 1))
      NEW_VERSION="${LATEST_STABLE_VERSION}-beta.${NEW_BETA_NUMBER}"
  else
      echo "No beta version found. Creating the first beta version."
      NEW_VERSION="${LATEST_STABLE_VERSION}-beta.0"
  fi
else
  NEW_VERSION=$(increment_version "$LATEST_STABLE_VERSION" "$VERSION_BUMP")
fi

echo "Bumping $PKG_NAME to $NEW_VERSION"
jq --arg new_version "$NEW_VERSION" '.version = $new_version' package.json > package.tmp.json && mv package.tmp.json package.json

if [[ "$VERSION_BUMP" == "prerelease" ]]; then
  yarn npm publish --tag beta --access public
else
  if [[ "$IS_PR" != "true" ]]; then
    if [[ -n $(git status --porcelain) ]]; then
      git add package.json
      git -c user.email="$COMMIT_EMAIL" \
          -c user.name="$COMMIT_NAME" \
          commit -m "V$NEW_VERSION"
    fi
    yarn npm publish --access public
    git tag "$PKG_NAME@$NEW_VERSION"
    git push https://x-access-token:${GH_PAT}@github.com/catalogfi/garden-book.git HEAD:main --tags
  else
    echo "Skipping commit for PR."
  fi
fi

yarn config unset yarnPath
jq 'del(.packageManager)' package.json > temp.json && mv temp.json package.json

if [[ "$IS_PR" != "true" && -n $(git status --porcelain) ]]; then
  git add .
  git -c user.email="$COMMIT_EMAIL" \
      -c user.name="$COMMIT_NAME" \
      commit -m "commit release script and config changes"
  git push https://x-access-token:${GH_PAT}@github.com/catalogfi/garden-book.git HEAD:main
fi

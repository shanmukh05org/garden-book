import { RollingText } from "../../../animations";
import { Typography } from "../../atoms";

type FooterLink = {
  title: string;
  link: string | undefined;
  isExternal: boolean;
  chain?: string;
  inputAsset?: string;
  inputChain?: string;
};

type FooterLinksProps = {
  title: string;
  links: Record<string, FooterLink>;
  hoveredIndex?: number | null;
  onHover?: (index: number | null) => void;
  className?: string;
  listClassName?: string;
  isRoutes?: boolean;
};

export const FooterLinks: React.FC<FooterLinksProps> = ({
  title,
  links,
  hoveredIndex,
  onHover,
  className = "gf-flex gf-w-full gf-flex-col gf-gap-3 md:gf-w-fit",
  listClassName = "gf-flex gf-flex-col gf-gap-1",
  isRoutes = false,
}) => {
  return (
    <div className={className}>
      <Typography
        size="h4"
        weight="medium"
        className="gf-flex gf-items-center gf-gap-2 gf-transition-all gf-duration-500 gf-ease-in-out gf-text-inherit"
      >
        <span>{title}</span>
      </Typography>
      <ul className={listClassName}>
        {Object.values(links).map(
          (link, index) =>
            link.link && (
              <li
                key={index}
                className={isRoutes ? "gf-w-fit" : ""}
                onMouseEnter={() => {
                  onHover?.(index);
                }}
                onMouseLeave={() => {
                  onHover?.(null);
                }}
              >
                <Typography
                  as="a"
                  href={link.link}
                  target="_blank"
                  size="h4"
                  weight="regular"
                  className={`gf-cursor-pointer gf-transition-all gf-duration-500 gf-ease-in-out gf-text-inherit ${
                    isRoutes
                      ? "gf-flex gf-w-fit gf-gap-0.5 gf-items-end gf-transition-colors gf-duration-500 gf-ease-in-out"
                      : ""
                  }`}
                >
                  {link.inputAsset && (
                    <RollingText
                      value={link.inputAsset || ""}
                      isHovered={hoveredIndex === index}
                    />
                  )}
                  {isRoutes && link.inputChain && (
                    <RollingText
                      delay={0.1}
                      className="gf-text-xs gf-italic gf-translate-y-[0.6px]"
                      value={link.inputChain}
                      isHovered={hoveredIndex === index}
                    />
                  )}
                  <RollingText
                    delay={0.15}
                    value={link.title}
                    isHovered={hoveredIndex === index}
                  />
                  {isRoutes && link.chain && (
                    <RollingText
                      delay={0.3}
                      className="gf-text-xs gf-italic gf-translate-y-[0.6px] -gf-translate-x-[2px]"
                      value={link.chain}
                      isHovered={hoveredIndex === index}
                    />
                  )}
                </Typography>
              </li>
            )
        )}
      </ul>
    </div>
  );
};

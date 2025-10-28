import { FC, HTMLAttributes, ReactNode } from "react";
import { Opacity, Typography } from "../../atoms";
import { cn } from "../../../utils/utils";

type InfoBadgeProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
};

const InfoBadge: FC<InfoBadgeProps> = ({ children, className, ...props }) => {
  return (
    <Opacity
      level="medium"
      className={cn("gf-px-4 gf-py-3 gf-rounded-3xl gf-w-max", className)}
      {...props}
    >
      <Typography size="h3" weight="bold">
        {children}
      </Typography>
    </Opacity>
  );
};

export { InfoBadge };

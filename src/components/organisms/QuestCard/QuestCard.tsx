import React, { ReactNode } from "react";
import { cva, VariantProps } from "class-variance-authority";
import { cn } from "../../../utils/utils";
import { Chip } from "../../molecules/";
import { LockIcon, OpenInFullIcon, Typography } from "../../atoms";

const questCardStyles = cva(
  ["gf-w-full gf-max-w-96 gf-p-4 gf-pb-5 md:gf-p-6 md:gf-pb-8 gf-rounded-2xl"],
  {
    variants: {
      variant: {
        locked: "gf-bg-white gf-bg-opacity-25",
        default: "gf-bg-white gf-bg-opacity-50",
      },
    },
    defaultVariants: {
      variant: "locked",
    },
  }
);

type QuestCardProps = VariantProps<typeof questCardStyles> & {
  title: string;
  description: string;
  chipContent: string;
  logo: ReactNode;
};

/**
 * QuestCard organism
 * @param variant default or locked
 * @param title partner name
 * @param description describing partnership
 * @param chipContent usually SEED reward amount
 * @returns QuestCard component
 */
export const QuestCard: React.FC<QuestCardProps> = ({
  variant,
  title,
  description,
  chipContent,
  logo,
}) => {
  return (
    <div className={cn(questCardStyles({ variant }))}>
      <div className="gf-flex gf-justify-between gf-items-center gf-mb-4">
        <Chip className="gf-cursor-pointer gf-px-2 gf-py-1">
          <Chip.Logo>{logo}</Chip.Logo>
          {title}
          <Chip.CheckBox checked={false} />
        </Chip>
        {variant === "default" ? (
          <OpenInFullIcon
            className="gf-cursor-pointer"
            height="20px"
            width="20px"
          />
        ) : (
          <LockIcon className="gf-cursor-pointer" height="20px" width="20px" />
        )}
      </div>
      <div className="gf-mb-3 md:gf-mb-8">
        <Typography size="h3" weight="medium">
          {description}
        </Typography>
      </div>
      <div className="gf-flex gf-justify-end gf-space-x-2">
        <Chip className="gf-pl-3 gf-pr-2 gf-py-1">
          <Typography size="h4" weight="medium">
            Quest Access
          </Typography>
          <Chip.CheckBox checked={false} />
        </Chip>
        <Chip className="gf-pl-3 gf-pr-2 gf-py-1">
          <Typography size="h4" weight="medium">
            {chipContent}
          </Typography>
          <Chip.CheckBox checked={false} />
        </Chip>
      </div>
    </div>
  );
};

import React from "react";
type SvgProps = React.SVGProps<SVGSVGElement>;

export const ArrowSyncIcon: React.FC<SvgProps> = (props) => {
  return (
    <svg
      width="14"
      height="12"
      viewBox="0 0 14 12"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M3.76656 11.7692L0.664062 8.66667L3.76656 5.56417L4.4794 6.26667L2.5794 8.16667H12.6641V9.16667H2.5794L4.4794 11.0667L3.76656 11.7692ZM10.2282 6.43584L9.5154 5.73334L11.4154 3.83334H1.33073V2.83334H11.4154L9.5154 0.933335L10.2282 0.230835L13.3307 3.33334L10.2282 6.43584Z" />
    </svg>
  );
};

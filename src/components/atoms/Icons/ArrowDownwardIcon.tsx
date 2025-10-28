import React from "react";
type SvgProps = React.SVGProps<SVGSVGElement>;

export const ArrowDownwardIcon: React.FC<SvgProps> = (props) => {
  return (
    <svg
      width="12"
      height="18"
      viewBox="0 0 12 18"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M6.0013 17.3333L0.167969 11.5L1.33464 10.3333L5.16797 14.1458V0.666656H6.83464V14.1458L10.668 10.3125L11.8346 11.5L6.0013 17.3333Z" />
    </svg>
  );
};

import React from "react";
type SvgProps = React.SVGProps<SVGSVGElement>;

export const ArrowUpwardIcon: React.FC<SvgProps> = (props) => {
  return (
    <svg
      width="12"
      height="18"
      viewBox="0 0 12 18"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M5.16797 17.3333V3.85416L1.33464 7.66666L0.167969 6.49999L6.0013 0.666656L11.8346 6.49999L10.668 7.68749L6.83464 3.85416V17.3333H5.16797Z" />
    </svg>
  );
};

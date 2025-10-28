import React from "react";
type SvgProps = React.SVGProps<SVGSVGElement>;

export const ArrowNorthWestIcon: React.FC<SvgProps> = (props) => {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M11.5013 12.6667L1.83464 3.00002V8.50002H0.167969V0.166687H8.5013V1.83335H3.0013L12.668 11.5L11.5013 12.6667Z" />
    </svg>
  );
};

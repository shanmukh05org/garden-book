import React from "react";
type SvgProps = React.SVGProps<SVGSVGElement>;

export const ArrowNorthEastIcon: React.FC<SvgProps> = (props) => {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M1.4987 12.6667L0.332031 11.5L9.9987 1.83335H4.4987V0.166687H12.832V8.50002H11.1654V3.00002L1.4987 12.6667Z" />
    </svg>
  );
};

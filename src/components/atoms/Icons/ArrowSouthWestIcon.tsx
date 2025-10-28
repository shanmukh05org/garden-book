import React from "react";
type SvgProps = React.SVGProps<SVGSVGElement>;

export const ArrowSouthWestIcon: React.FC<SvgProps> = (props) => {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M0.167969 12.8333V4.49998H1.83464V9.99998L11.5013 0.333313L12.668 1.49998L3.0013 11.1666H8.5013V12.8333H0.167969Z" />
    </svg>
  );
};

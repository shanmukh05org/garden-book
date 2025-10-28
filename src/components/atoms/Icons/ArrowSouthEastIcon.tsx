import React from "react";
type SvgProps = React.SVGProps<SVGSVGElement>;

export const ArrowSouthEastIcon: React.FC<SvgProps> = (props) => {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M4.4987 12.8333V11.1666H9.9987L0.332031 1.49998L1.4987 0.333313L11.1654 9.99998V4.49998H12.832V12.8333H4.4987Z" />
    </svg>
  );
};

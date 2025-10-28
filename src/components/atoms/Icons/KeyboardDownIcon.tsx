import React from "react";
type SvgProps = React.SVGProps<SVGSVGElement>;

export const KeyboardDownIcon: React.FC<SvgProps> = (props) => {
  return (
    <svg
      width="10"
      height="7"
      viewBox="0 0 10 7"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M5 6.83335L0 1.83335L1.16667 0.666687L5 4.50002L8.83333 0.666687L10 1.83335L5 6.83335Z" />
    </svg>
  );
};

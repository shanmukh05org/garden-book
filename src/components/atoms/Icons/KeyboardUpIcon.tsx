import React from "react";
type SvgProps = React.SVGProps<SVGSVGElement>;

export const KeyboardUpIcon: React.FC<SvgProps> = (props) => {
  return (
    <svg
      width="10"
      height="7"
      viewBox="0 0 10 7"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M5 3.00002L1.16667 6.83335L0 5.66669L5 0.666687L10 5.66669L8.83333 6.83335L5 3.00002Z" />
    </svg>
  );
};

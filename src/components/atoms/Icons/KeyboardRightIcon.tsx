import React from "react";
type SvgProps = React.SVGProps<SVGSVGElement>;

export const KeyboardRightIcon: React.FC<SvgProps> = (props) => {
  return (
    <svg
      width="7"
      height="10"
      viewBox="0 0 7 10"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M4.5013 5L0.667969 1.16667L1.83464 0L6.83464 5L1.83464 10L0.667969 8.83333L4.5013 5Z" />
    </svg>
  );
};

import React from "react";
type SvgProps = React.SVGProps<SVGSVGElement>;

export const MenuIcon: React.FC<SvgProps> = (props) => {
  return (
    <svg
      width="16"
      height="10"
      viewBox="0 0 16 10"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M0.5 10V8.33333H15.5V10H0.5ZM0.5 5.83333V4.16667H15.5V5.83333H0.5ZM0.5 1.66667V0H15.5V1.66667H0.5Z" />
    </svg>
  );
};

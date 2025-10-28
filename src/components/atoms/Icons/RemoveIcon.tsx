import React from "react";
type SvgProps = React.SVGProps<SVGSVGElement>;

export const RemoveIcon: React.FC<SvgProps> = (props) => {
  return (
    <svg
      width="12"
      height="2"
      viewBox="0 0 12 2"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M0.167969 1.83332V0.166656H11.8346V1.83332H0.167969Z" />
    </svg>
  );
};

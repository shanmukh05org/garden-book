import React from "react";
type SvgProps = React.SVGProps<SVGSVGElement>;

export const HorizontalSwap: React.FC<SvgProps> = (props) => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <mask
        id="mask0_29218_23055"
        style={{ maskType: "alpha" }}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="16"
        height="16"
      >
        <rect width="16" height="16" fill="#D9D9D9" />
      </mask>
      <g mask="url(#mask0_29218_23055)">
        <path
          d="M4.76852 12.9935L1.66602 9.891L4.76852 6.7885L5.47118 7.50133L3.58135 9.391H8.43518V10.391H3.58135L5.47118 12.2808L4.76852 12.9935ZM11.2302 9.20517L10.5275 8.49233L12.4173 6.6025H7.56352V5.60267H12.4173L10.5275 3.71283L11.2302 3L14.3327 6.1025L11.2302 9.20517Z"
          fill="#FC79C1"
        />
      </g>
    </svg>
  );
};

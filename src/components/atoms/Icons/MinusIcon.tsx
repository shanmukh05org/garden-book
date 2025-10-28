import React from "react";

type SvgProps = React.SVGProps<SVGSVGElement> & {
  rectFill?: string; 
  pathFill?: string; 
};

export const MinusIcon: React.FC<SvgProps> = ({
  rectFill = "#F7CFDB",
  pathFill = "#E36492",
  ...props
}) => {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="20" height="20" rx="10" fill={rectFill} />
      <mask id="mask0_16264_15926" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="2" y="2" width="16" height="16">
        <rect x="2" y="2" width="16" height="16" fill="#D9D9D9" />
      </mask>
      <g mask="url(#mask0_16264_15926)">
        <path 
          d="M5.9987 10.6668C5.80981 10.6668 5.65148 10.6029 5.5237 10.4752C5.39592 10.3474 5.33203 10.1891 5.33203 10.0002C5.33203 9.81127 5.39592 9.65294 5.5237 9.52516C5.65148 9.39738 5.80981 9.3335 5.9987 9.3335H13.9987C14.1876 9.3335 14.3459 9.39738 14.4737 9.52516C14.6015 9.65294 14.6654 9.81127 14.6654 10.0002C14.6654 10.1891 14.6015 10.3474 14.4737 10.4752C14.3459 10.6029 14.1876 10.6668 13.9987 10.6668H5.9987Z" 
          fill={pathFill} 
        />
      </g>
    </svg>
  );
};

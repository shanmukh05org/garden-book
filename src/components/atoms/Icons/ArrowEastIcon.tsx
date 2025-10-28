import React from "react";
type SvgProps = React.SVGProps<SVGSVGElement>;

export const ArrowEastIcon: React.FC<SvgProps> = (props) => {
  return (
    <svg
      width="21"
      height="14"
      viewBox="0 0 21 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M13.1367 14L11.7117 12.6L16.3117 8H0.136719V6H16.3117L11.7367 1.4L13.1367 0L20.1367 7L13.1367 14Z"
        fill="currentColor"
      />
    </svg>
  );
};

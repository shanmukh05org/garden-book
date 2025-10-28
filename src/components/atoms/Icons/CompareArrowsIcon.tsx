import React from "react";
type SvgProps = React.SVGProps<SVGSVGElement>;

export const CompareArrowsIcon: React.FC<SvgProps> = (props) => {
  return (
    <svg
      width="15"
      height="12"
      viewBox="0 0 15 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M4.53203 11.666L3.55203 10.6863L5.35453 8.91602H0.332031V7.54102H5.35453L3.55203 5.7707L4.53203 4.79102L8.03203 8.22852L4.53203 11.666ZM10.132 7.54102L6.63203 4.10352L10.132 0.666016L11.112 1.6457L9.30953 3.41602H14.332V4.79102H9.30953L11.112 6.56133L10.132 7.54102Z"
        fill="currentColor"
      />
    </svg>
  );
};

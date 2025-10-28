import React from "react";
type SvgProps = React.SVGProps<SVGSVGElement>;

export const GMXLogo: React.FC<SvgProps> = (props) => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <circle cx="10" cy="10" r="10" fill="currentColor" />
      <path
        d="M16.6693 13.8621L10.0128 4.16669L3.33594 13.8621H12.6383L10.0128 10.1618L8.71039 12.0845H7.32623L10.0137 8.21885L13.8987 13.8625L16.6693 13.8621Z"
        fill="url(#paint0_linear_11636_3468)"
      />
      <defs>
        <linearGradient
          id="paint0_linear_11636_3468"
          x1="10.4826"
          y1="4.41878"
          x2="6.34171"
          y2="14.9832"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#03D1CF" stopOpacity="0.988" />
          <stop offset="1" stopColor="#4E09F8" />
        </linearGradient>
      </defs>
    </svg>
  );
};

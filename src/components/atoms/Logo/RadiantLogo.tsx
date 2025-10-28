import React from "react";
type SvgProps = React.SVGProps<SVGSVGElement>;

export const RadiantLogo: React.FC<SvgProps> = (props) => {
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
        d="M12.3721 10.9825L18.3346 10L12.3721 9.01752L15.8938 4.10752L10.9838 7.62919L10.0013 1.66669L9.01964 7.62919L4.1088 4.10752L7.63047 9.01752L1.66797 10L7.63047 10.9825L4.1088 15.8925L9.01964 12.3709L10.0013 18.3334L10.9838 12.3709L15.8938 15.8925L12.3721 10.9825Z"
        fill="url(#paint0_linear_11636_3467)"
      />
      <defs>
        <linearGradient
          id="paint0_linear_11636_3467"
          x1="10.0015"
          y1="1.8013"
          x2="10.0015"
          y2="18.2113"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.1028" stopColor="#00FFAA" />
          <stop offset="0.999" stopColor="#5F00FA" />
        </linearGradient>
      </defs>
    </svg>
  );
};

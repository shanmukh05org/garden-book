import React from "react";
type SvgProps = React.SVGProps<SVGSVGElement>;

export const TrustWallet: React.FC<SvgProps> = (props) => {
  return (
    <svg
      width="20"
      height="22"
      viewBox="0 0 20 22"
      {...props}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 3.11128L9.61454 0V21.5385C2.74692 18.6664 0 13.1622 0 10.0515V3.11128Z"
        fill="#0500FF"
      />
      <path
        d="M19.2317 3.11128L9.61719 0V21.5385C16.4848 18.6664 19.2317 13.1622 19.2317 10.0515V3.11128Z"
        fill="url(#paint0_linear_12337_5697)"
      />
      <defs>
        <linearGradient
          id="paint0_linear_12337_5697"
          x1="16.6778"
          y1="-1.50826"
          x2="9.47321"
          y2="21.2625"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.02" stopColor="#0000FF" />
          <stop offset="0.08" stopColor="#0094FF" />
          <stop offset="0.16" stopColor="#48FF91" />
          <stop offset="0.42" stopColor="#0094FF" />
          <stop offset="0.68" stopColor="#0038FF" />
          <stop offset="0.9" stopColor="#0500FF" />
        </linearGradient>
      </defs>
    </svg>
  );
};

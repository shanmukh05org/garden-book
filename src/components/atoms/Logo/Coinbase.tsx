import React from "react";
type SvgProps = React.SVGProps<SVGSVGElement>;

export const Coinbase: React.FC<SvgProps> = (props) => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      {...props}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 12C0 18.6267 5.37333 24 12 24C18.6267 24 24 18.6267 24 12C24 5.37333 18.6267 0 12 0C5.37333 0 0 5.37333 0 12ZM8.93332 8.1333C8.49 8.1333 8.1333 8.49 8.1333 8.93332V15.0667C8.1333 15.51 8.49 15.8667 8.93332 15.8667H15.0667C15.51 15.8667 15.8667 15.51 15.8667 15.0667V8.93332C15.8667 8.49 15.51 8.1333 15.0667 8.1333H8.93332Z"
        fill="#0052FF"
      />
    </svg>
  );
};

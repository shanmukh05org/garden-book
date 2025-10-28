import { FC, HTMLAttributes } from "react";

type TokenNetworkLogosProps = HTMLAttributes<HTMLDivElement> & {
  tokenLogo?: string;
  chainLogo?: string;
  className?: string;
  iconStyle?: string;
};

export const TokenNetworkLogos: FC<TokenNetworkLogosProps> = ({
  tokenLogo,
  chainLogo,
  className,
  iconStyle,
  ...rest
}) => {
  return (
    <div
      className={`gf-relative gf-flex gf-h-5 gf-items-center gf-justify-between  ${
        chainLogo && chainLogo !== tokenLogo ? "gf-w-[36px]" : "gf-w-5"
      } ${className ?? ""}`}
      {...rest}
    >
      <img
        src={tokenLogo}
        className={`gf-absolute gf-left-0 gf-z-30 gf-h-5 gf-w-5 ${
          iconStyle ?? ""
        }`}
      />
      {chainLogo && chainLogo !== tokenLogo && (
        <img
          src={chainLogo}
          className={`gf-absolute gf-right-0 gf-z-20 gf-h-5 gf-w-5 ${
            iconStyle ?? ""
          }`}
        />
      )}
    </div>
  );
};

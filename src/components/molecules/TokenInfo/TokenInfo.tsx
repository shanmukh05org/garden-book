import React from "react";
import { cn } from "../../../utils/utils";
import { Typography } from "../../atoms";
import { KeyboardDownIcon } from "../../atoms";
import { TokenNetworkLogos } from "../TokenNetworkLogos/TokenNetworkLogos";

type TokenInfoProps = {
  symbol: string;
  tokenLogo: string;
  chainLogo?: string;
} & React.HTMLAttributes<HTMLDivElement>;

export const TokenInfo: React.FC<TokenInfoProps> = ({
  symbol,
  tokenLogo,
  chainLogo,
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        "gf-flex gf-text-left gf-cursor-pointer gf-w-max",
        className
      )}
      {...props}
    >
      <button className="gf-flex gf-flex-row gf-justify-center gf-items-center gf-gap-2 gf-w-full focus:gf-outline-none">
        <Typography size="h2" weight="regular">
          {symbol}
        </Typography>
        <div
          className={`gf-flex gf-items-center gf-gap-1`}
        >
          <TokenNetworkLogos
            tokenLogo={tokenLogo || ""}
            chainLogo={chainLogo || ""}
          />
          <span>
            <KeyboardDownIcon />
          </span>
        </div>
      </button>
    </div>
  );
};

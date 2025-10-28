import { StoryObj } from "@storybook/react";
import { GradientScroll } from "./GradientScroll";
import { StarIcon } from "../../atoms/Icons/StarIcon";
import { Typography } from "../../atoms/Typography/Typography";
import { TokenNetworkLogos } from "../TokenNetworkLogos/TokenNetworkLogos";

const meta = {
  title: "Molecules/GradientScroll",
  component: GradientScroll,
  parameters: {
    layout: "centered",
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

const baseAssets = [
  {
    tokenLogo: "https://garden-finance.imgix.net/token-images/wbtc.svg",
    chainLogo:
      "https://garden-finance.imgix.net/chain_images/arbitrumSepolia.svg",
    symbol: "WBTC",
    name: "Wrapped Bitcoin",
  },
  {
    tokenLogo: "https://garden-finance.imgix.net/token-images/seed.svg",
    chainLogo:
      "https://garden-finance.imgix.net/chain_images/arbitrumSepolia.svg",
    symbol: "SEED",
    name: "Garden",
  },
  {
    tokenLogo: "https://garden-finance.imgix.net/token-images/wbtc.svg",
    chainLogo: "https://garden-finance.imgix.net/chain_images/base.svg",
    symbol: "WBTC",
    name: "Wrapped Bitcoin",
  },
];

const assetSelectorData = Array.from({ length: 18 }, (_, index) => {
  const baseAsset = baseAssets[index % baseAssets.length];
  return baseAsset;
});

const transactionHistoryData = Array(9).fill({
  amount: "0.009",
  tokenLogo: "https://garden-finance.imgix.net/token-images/bitcoin.svg",
  targetAmount: "948.464556",
  targetTokenLogo: "https://garden-finance.imgix.net/token-images/usdt.svg",
  chainLogo: "https://garden-finance.imgix.net/chain_images/base.svg",
  status: "Completed",
  time: "16 minutes ago",
});

export const AssetSelector: Story = {
  args: {
    children: (
      <div className="gf-w-[480px] gf-px-4 gf-py-1 gf-overflow-hidden">
        {assetSelectorData.map((asset, index) => (
          <div
            key={index}
            className="gf-flex gf-justify-between gf-items-center gf-py-1.5 gf-cursor-pointer gf-hover:bg-off-white gf-w-full"
          >
            <div className="gf-flex gf-items-center gf-gap-2 gf-w-full">
              <div className="gf-w-10">
                <TokenNetworkLogos
                  tokenLogo={asset.tokenLogo}
                  chainLogo={asset.chainLogo}
                />
              </div>
              <Typography size="h4" weight="medium" className="gf-w-1/6">
                {asset.symbol}
              </Typography>
              <Typography
                className="gf-!text-mid-grey gf-w-2/3 gf-opacity-80"
                size={"h5"}
                breakpoints={{ sm: "h4" }}
                weight="medium"
              >
                {asset.name}
              </Typography>
            </div>
            <StarIcon className={`fill-light-grey`} />
          </div>
        ))}
      </div>
    ),
    height: 200,
    className: "gf-rounded-2xl",
  },
};

export const TransactionHistory: Story = {
  args: {
    children: (
      <div className="gf-w-[480px] gf-px-4 gf-py-1 gf-overflow-hidden">
        {transactionHistoryData.map((transaction, index) => (
          <div key={index} className="gf-w-full">
            <div className="gf-flex gf-flex-col gf-gap-1 gf-p-4 gf-cursor-pointer gf-hover:bg-white/50">
              <div className="gf-flex gf-flex-col gf-gap-1">
                <div className="gf-flex gf-justify-between gf-items-center">
                  <div className="gf-flex gf-grow gf-basis-0 gf-items-center gf-gap-2">
                    <span className="gf-font-haffer gf-text-dark-grey gf-text-base gf-leading-6 gf-font-medium">
                      {transaction.amount}
                    </span>
                    <div className="gf-relative gf-flex gf-items-center gf-justify-between gf-h-5 gf-w-5">
                      <img
                        src={transaction.tokenLogo}
                        className="gf-absolute gf-left-0 gf-w-5 gf-h-5 gf-z-30 gf-rounded-full"
                      />
                    </div>
                  </div>
                  <svg
                    width="18"
                    height="12"
                    viewBox="0 0 18 12"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M11.5013 11.8333L10.3138 10.6667L14.1471 6.83332H0.667969V5.16666H14.1471L10.3346 1.33332L11.5013 0.166656L17.3346 5.99999L11.5013 11.8333Z"></path>
                  </svg>
                  <div className="gf-flex gf-grow gf-basis-0 gf-justify-end gf-items-center gf-gap-2">
                    <span className="gf-font-haffer gf-text-dark-grey gf-text-base gf-leading-6 gf-font-medium">
                      {transaction.targetAmount}
                    </span>
                    <div className="gf-relative gf-flex gf-items-center gf-justify-between gf-h-5 gf-w-[36px]">
                      <img
                        src={transaction.targetTokenLogo}
                        className="gf-absolute gf-left-0 gf-w-5 gf-h-5 gf-z-30 gf-rounded-full"
                      />
                      <img
                        src={transaction.chainLogo}
                        className="gf-absolute gf-right-0 gf-w-5 gf-h-5 gf-z-20 gf-rounded-full"
                      />
                    </div>
                  </div>
                </div>
                <div className="gf-flex gf-justify-between">
                  <span className="gf-font-haffer gf-text-dark-grey gf-text-xs gf-leading-4 gf-font-medium">
                    {transaction.status}
                  </span>
                  <span className="gf-font-haffer gf-text-dark-grey gf-text-xs gf-leading-4 gf-font-medium">
                    {transaction.time}
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-white/50 w-full h-px"></div>
          </div>
        ))}
      </div>
    ),
    height: 300,
    className: "gf-rounded-2xl",
  },
};

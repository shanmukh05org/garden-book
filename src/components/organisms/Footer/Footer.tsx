import React, { useState } from "react";
import { GardenIcon } from "../../atoms/Logo";
import {
  APIIcon,
  BlogIcon,
  BrandKitIcon,
  CopyrightsIcon,
  DiscordIcon,
  DraftIcon,
  SDKIcon,
  SearchIconThin,
  StakeIcon,
  SwapHorizontalIcon,
  Typography,
  XIcon,
} from "../../atoms";
import { cn } from "../../../utils/utils";
import { FooterBackgroundAnimation } from "./FooterBackgroundAnimation";
import { FooterLinks } from "./FooterLink";
import MaskURL from "../../../assets/maskRect.svg";
import { useClientOnly } from "../../../hooks/useClientOnly";

type FooterProps = React.HTMLAttributes<HTMLDivElement> & {
  network?: string;
  navigate?: (path: string) => void;
  maskUrl?: string;
};

enum Network {
  MAINNET = "mainnet",
  TESTNET = "testnet",
}

export const Footer: React.FC<FooterProps> = ({
  className,
  network = "mainnet",
  maskUrl = MaskURL,
  ...props
}) => {
  const [isLogoHovered, setIsLogoHovered] = useState(false);
  const [hoveredRouteIndex, setHoveredRouteIndex] = useState<number | null>(
    null
  );
  const isClient = useClientOnly();

  const appLink =
    network && network === Network.TESTNET
      ? "https://testnet.garden.finance"
      : "https://app.garden.finance";

  const homepage = "https://garden.finance";

  const INTERNAL_ROUTES = {
    Products: {
      swap: {
        title: "Swap",
        link:
          network && network === Network.TESTNET
            ? `${appLink}/?input-chain=bitcoin_testnet&input-asset=BTC`
            : `${appLink}/?input-chain=bitcoin&input-asset=BTC`,
        isExternal: true,
        icon: <SwapHorizontalIcon />,
      },
      stake: {
        title: "Stake",
        link:
          network && network === Network.TESTNET
            ? undefined
            : `${appLink}/stake`,
        isExternal: true,
        icon: <StakeIcon />,
      },
      explorer: {
        title: "Explorer",
        link:
          network && network === Network.TESTNET
            ? "https://testnet-explorer.garden.finance/"
            : "https://explorer.garden.finance/",
        isExternal: true,
        icon: <SearchIconThin />,
      },
    },
    Resources: {
      blog: {
        title: "Blog",
        link: `${homepage}/blog`,
        isExternal: true,
        icon: <BlogIcon />,
      },
      brandkit: {
        title: "Media kit",
        link: "https://drive.google.com/drive/folders/1ZRAxs6jwhO6vLkadb9XOG7XqOQ4XLr0t?usp=sharing",
        isExternal: true,
        icon: <BrandKitIcon />,
      },
      analytics: {
        title: "Analytics",
        link: "https://dune.com/garden_finance/gardenfinance",
        isExternal: true,
        icon: null,
      },
      Audits: {
        title: "Audits",
        link: "https://github.com/gardenfi/audits",
        isExternal: true,
        icon: null,
      },
    },
    Developers: {
      docs: {
        title: "Docs",
        link: "https://docs.garden.finance/",
        isExternal: true,
        icon: <DraftIcon />,
      },
      api: {
        title: "API",
        link: "https://docs.garden.finance/developers/api/overview",
        isExternal: true,
        icon: <APIIcon />,
      },
      sdk: {
        title: "SDK",
        link: "https://docs.garden.finance/developers/sdk/overview",
        isExternal: true,
        icon: <SDKIcon />,
      },
    },
  };

  const Routes = {
    btcToSol: {
      title: "BTC to SOL",
      link: homepage + "/routes/bridge-btc-to-sol",
      chain: "Solana",
      isExternal: true,
    },
    btcToEth: {
      title: "BTC to ETH",
      link: homepage + "/routes/bridge-btc-to-eth",
      chain: "Ethereum",
      isExternal: true,
    },
    btcToUsdc: {
      title: "BTC to USDC",
      link: homepage + "/routes/bridge-btc-to-usdc-arbitrum",
      chain: "Arbitrum",
      isExternal: true,
    },
    btctoUsdcEth: {
      title: "BTC to USDC",
      link: homepage + "/routes/bridge-btc-to-usdc-ethereum",
      chain: "Ethereum",
      isExternal: true,
    },
    btcToWbtc: {
      title: "BTC to WBTC",
      link: homepage + "/routes/bridge-btc-to-wbtc-ethereum",
      chain: "Ethereum",
      isExternal: true,
    },
    btcTocbBtc: {
      title: "BTC to cbBtc",
      link: homepage + "/routes/bridge-btc-to-cbbtc-base",
      chain: "Base",
      isExternal: true,
    },
    btcToSui: {
      title: "BTC to SUI",
      link: homepage + "/routes/bridge-btc-to-sui",
      chain: "Sui",
      isExternal: true,
    },
    btcToWbtcUni: {
      title: "BTC to WBTC",
      link: homepage + "/routes/bridge-btc-to-wbtc-unichain",
      chain: "Unichain",
      isExternal: true,
    },
    btcToBnb: {
      title: "BTC to BNB",
      link: homepage + "/routes/bridge-btc-to-bnb",
      chain: "BNB Chain",
      isExternal: true,
    },
    cbBtcBaseTocbBtcSolana: {
      title: " to cbBtc",
      link: homepage + "/routes/bridge-cbbtc-base-to-cbbtc-solana",
      inputAsset: "cbBtc",
      inputChain: "Base",
      chain: "Solana",
      isExternal: true,
    },
    usdcBnbToBtc: {
      title: " to BTC",
      link: homepage + "/routes/bridge-usdc-bnb-to-btc",
      inputAsset: "USDC",
      inputChain: "BNB Chain",
      chain: "Bitcoin",
      isExternal: true,
    },
  };

  const SOCIAL_LINKS = {
    discord: "https://discord.gg/7feudTFMXB",
    x: "https://x.com/gardenfi",
  };

  const { Products, Resources, Developers } = INTERNAL_ROUTES;

  return (
    <footer
      className={cn(
        "gf-z-10 gf-relative gf-mx-auto gf-flex gf-w-full gf-flex-col gf-items-center gf-justify-center gf-bg-white gf-px-6 gf-pb-10 gf-pt-20 md:gf-px-10",
        className,
        isLogoHovered ? "gf-text-white" : "gf-text-dark-grey"
      )}
      {...props}
    >
      <div className="gf-z-30 gf-w-full gf-max-w-screen-2xl">
        <div className="gf-mx-auto gf-flex gf-w-full gf-flex-col gf-items-start gf-justify-between gf-gap-8">
          <div className="gf-flex gf-w-full gf-items-center gf-justify-between gf-gap-6">
            <GardenIcon
              onMouseEnter={() => setIsLogoHovered(true)}
              onMouseLeave={() => setIsLogoHovered(false)}
              className="gf-h-8 gf-w-8 gf-cursor-pointer gf-duration-500 gf-ease-in-out"
              onClick={(e) => e.preventDefault()}
            />
            <div className="gf-flex gf-items-center gf-gap-4">
              <XIcon
                onClick={() => {
                  if (isClient) {
                    window.open(SOCIAL_LINKS.x, "_blank");
                  }
                }}
                className="gf-cursor-pointer gf-duration-500 gf-ease-in-out"
              />
              <DiscordIcon
                onClick={() => {
                  if (isClient) {
                    window.open(SOCIAL_LINKS.discord, "_blank");
                  }
                }}
                className="gf-cursor-pointer gf-duration-500 gf-ease-in-out"
              />
            </div>
          </div>
          <div className="gf-flex gf-w-full gf-max-w-screen-2xl gf-flex-col-reverse gf-items-start gf-justify-between gf-gap-6 md:gf-flex-row">
            <div className="gf-flex gf-w-full gf-flex-col sm:gf-flex-row gf-gap-6 gf-items-start gf-justify-between sm:gf-gap-3 md:gf-w-fit">
              <div className="gf-w-full md:gf-hidden">
                <FooterLinks
                  title="Resources"
                  links={Resources}
                  className="gf-flex gf-w-full gf-flex-col gf-gap-3"
                  listClassName="gf-flex gf-flex-col gf-gap-2"
                />
              </div>
              <div className="gf-flex gf-w-full gf-max-w-[400px] gf-flex-col gf-gap-3 md:gf-w-fit">
                <FooterLinks
                  title="Routes"
                  links={Routes}
                  hoveredIndex={hoveredRouteIndex}
                  onHover={setHoveredRouteIndex}
                  className="gf-flex gf-w-full gf-max-w-[400px] gf-flex-col gf-gap-3 md:gf-w-fit"
                  listClassName="gf-grid gf-w-full gf-grid-cols-1 gf-gap-1 gf-gap-x-8 md:gf-grid-cols-2 md:gf-grid-rows-2"
                  isRoutes={true}
                />
              </div>
            </div>
            <div className="gf-flex gf-w-full gf-items-start gf-justify-between gf-gap-3 md:gf-w-fit md:gf-gap-16">
              <FooterLinks
                title="Products"
                links={Products}
                className="gf-flex gf-w-full gf-flex-col gf-gap-3 md:gf-w-fit"
                listClassName="gf-flex gf-w-fit gf-flex-col gf-gap-1 gf-gap-x-6"
              />
              <FooterLinks
                title="Developers"
                links={Developers}
                className="gf-flex gf-w-full gf-flex-col gf-gap-3 md:gf-w-fit"
                listClassName="gf-flex gf-flex-col gf-gap-1"
              />
              <div className="gf-hidden md:gf-flex">
                <FooterLinks
                  title="Resources"
                  links={Resources}
                  className="gf-flex gf-w-full gf-flex-col gf-gap-3"
                  listClassName="gf-flex gf-flex-col gf-gap-1"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="gf-relative gf-mt-6 gf-flex gf-w-full gf-max-w-screen-2xl gf-items-center gf-justify-center">
          <div
            className={`gf-absolute gf-left-0 gf-top-0 gf-h-[1px] gf-w-full gf-transition-all gf-duration-500 gf-ease-in-out ${
              isLogoHovered ? "gf-bg-white" : "gf-bg-dark-grey"
            }`}
          />
          <div className="gf-z-10 gf-my-6 gf-flex gf-w-full gf-items-center gf-justify-between gf-gap-4">
            <div className="gf-flex gf-w-fit gf-items-center gf-justify-start gf-gap-6">
              <Typography
                size="h5"
                className="gf-flex gf-items-center gf-gap-1 gf-transition-all gf-duration-500 gf-ease-in-out gf-text-inherit"
                weight="regular"
              >
                <CopyrightsIcon />
                <span>Garden</span>
                <span>2025</span>
              </Typography>
            </div>
            <div className="gf-flex gf-w-fit gf-items-center gf-justify-end gf-gap-6">
              <Typography
                size="h5"
                as="a"
                className="gf-cursor-pointer gf-underline-offset-2 gf-transition-all gf-duration-500 gf-ease-in-out gf-hover:underline gf-text-inherit"
                weight="regular"
                href="/privacy.pdf"
                target="_blank"
              >
                Privacy Policy
              </Typography>

              <Typography
                as="a"
                size="h5"
                className="gf-cursor-pointer gf-underline-offset-2 gf-transition-all gf-duration-500 gf-ease-in-out gf-hover:underline gf-text-inherit"
                weight="regular"
                href="/terms.pdf"
                target="_blank"
              >
                Terms of Service
              </Typography>
            </div>
          </div>
        </div>
      </div>
      <FooterBackgroundAnimation
        isMobile={false}
        isLogoHovered={isLogoHovered}
        maskUrl={maskUrl}
      />
    </footer>
  );
};

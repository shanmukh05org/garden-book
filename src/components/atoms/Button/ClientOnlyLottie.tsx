import { useEffect, useState } from "react";
import { ClientOnly } from "../ClientOnly/ClientOnly";

interface ClientOnlyLottieProps {
  animationData: any;
  loop?: boolean;
  autoplay?: boolean;
  style?: React.CSSProperties;
}

export const ClientOnlyLottie = ({
  animationData,
  loop = true,
  autoplay = true,
  style,
}: ClientOnlyLottieProps) => {
  const [LottieComponent, setLottieComponent] = useState<any>(null);

  useEffect(() => {
    import("lottie-react").then((module) => {
      setLottieComponent(() => module.default);
    });
  }, []);

  return (
    <ClientOnly fallback={<div style={style} />}>
      {LottieComponent ? (
        <LottieComponent
          animationData={animationData}
          loop={loop}
          autoplay={autoplay}
          style={style}
        />
      ) : (
        <div style={style} />
      )}
    </ClientOnly>
  );
};

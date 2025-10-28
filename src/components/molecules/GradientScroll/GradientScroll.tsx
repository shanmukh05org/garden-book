import {
  FC,
  HTMLAttributes,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { cn } from "../../../utils/utils";
type GradientScrollProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
  className?: string;
  gradientClassName?: string;
  height: number | string;
  gradientHeight?: number | string;
  onClose?: boolean;
};

const GradientScroll: FC<GradientScrollProps> = ({
  children,
  className,
  height,
  gradientHeight = 24,
  onClose = false,
  ...props
}) => {
  const [showGradientBottom, setShowGradientBottom] = useState(true);
  const [showGradientTop, setShowGradientTop] = useState<boolean>(true);

  const listRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (listRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = listRef.current;
      setShowGradientBottom(scrollTop + clientHeight < scrollHeight);
      setShowGradientTop(scrollTop > 0);
    }
  };

  useEffect(() => {
    if (onClose && listRef.current) {
      listRef.current.scrollTop = 0;
    }
  }, [onClose]);

  useEffect(() => {
    const container = listRef.current;
    const content = contentRef.current;
    if (!container || !content) return;

    handleScroll();
    
    const resizeObserver = new ResizeObserver(() => {
      handleScroll();
    });

    resizeObserver.observe(container);
    resizeObserver.observe(content);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      className={cn(
        "gf-w-full gf-bg-white gf-relative gf-overflow-hidden",
        className
      )}
      style={{ height: typeof height === "number" ? `${height}px` : height }}
      {...props}
    >
      <div
        className="gf-h-full gf-w-full gf-overflow-auto gf-no-scrollbar"
        onScroll={handleScroll}
        ref={listRef}
      >
        <div ref={contentRef}>
          {children}
        </div>
      </div>
      {showGradientTop && (
        <div
          className=" gf-w-full gf-absolute gf-top-0 gf-left-0 gf-z-40 gf-bg-gradient-to-b gf-from-white gf-via-white/80 gf-to-transparent gf-pointer-events-none"
          style={{
            height:
              typeof gradientHeight === "number"
                ? `${gradientHeight}px`
                : gradientHeight,
          }}
        ></div>
      )}
      {showGradientBottom && (
        <div
          className=" gf-w-full gf-absolute gf-bottom-0 gf-left-0 gf-z-40 gf-bg-gradient-to-t gf-from-white gf-via-white/80 gf-to-transparent gf-pointer-events-none"
          style={{
            height:
              typeof gradientHeight === "number"
                ? `${gradientHeight}px`
                : gradientHeight,
          }}
        ></div>
      )}
    </div>
  );
};

export { GradientScroll };

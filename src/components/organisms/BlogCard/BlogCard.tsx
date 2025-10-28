import React, { useEffect, useState } from "react";
import { Opacity, Typography } from "../../atoms";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import placeholderUrl from "/src/assets/blogPlaceholder.svg";
import { cn } from "../../../utils/utils";

type BlogCardProps = {
  thumbnail?: string;
  category: string;
  date: string;
  title: string;
  className?: string;
  thumbnailClassName?: string;
};

/**
 * BlogCard
 * @param thumbnail image url
 * @param category of the blog
 * @param date of publishing for blog
 * @param title of the blog
 * @param className for the blog card itself
 * @param thumbnailClassName for the image inside blog card
 * @returns BlogCard component
 */
export const BlogCard: React.FC<BlogCardProps> = ({
  thumbnail,
  category,
  date,
  title,
  className,
  thumbnailClassName
}) => {
  const [loaded, setLoaded] = useState(false);
  const [imageSrc, setImageSrc] = useState(thumbnail ?? placeholderUrl);

  useEffect(() => {
    setImageSrc(thumbnail ?? placeholderUrl);
  }, [thumbnail]);

  const handleError = () => {
    setImageSrc(placeholderUrl);
  };

  return (
    <Opacity level="semi-dark" className="gf-rounded-2xl h-full">
      <div className={cn(className, `gf-overflow-hidden gf-rounded-2xl`)}>
        <div
          className={cn(thumbnailClassName, `${
            loaded ? "" : "gf-filter gf-blur-md"
          }`)}
        >
          <LazyLoadImage
            alt={title}
            effect="blur"
            src={imageSrc}
            onLoad={() => setLoaded(true)}
            onError={handleError}
          />
        </div>
        <div className="gf-px-4 gf-pt-4 gf-pb-5 gf-md:px-5 gf-md:pb-11">
          <div className="gf-flex gf-justify-between gf-mb-3">
            <Typography
              size="h5"
              weight="medium"
              className="gf-bg-rose gf-px-3 gf-py-1 gf-rounded-full"
            >
              {category}
            </Typography>
            <Typography size="h5" weight="medium" className="gf-px-3 gf-py-1">
              {date}
            </Typography>
          </div>
          <Typography size="h3" weight="bold">
            {title}
          </Typography>
        </div>
      </div>
    </Opacity>
  );
};

import { useState, type ImgHTMLAttributes } from "react";

type CafeImageProps = ImgHTMLAttributes<HTMLImageElement>;

/** Keeps the layout intact when an uploaded/remote image is no longer available. */
export default function CafeImage({ src, alt, onError, ...props }: CafeImageProps) {
  const [hasFailed, setHasFailed] = useState(false);
  const fallbackSrc = "/odeyssey.png";

  return (
    <img
      {...props}
      src={hasFailed || !src ? fallbackSrc : src}
      alt={alt}
      onError={(event) => {
        onError?.(event);
        if (!hasFailed && event.currentTarget.src !== new URL(fallbackSrc, window.location.href).href) {
          setHasFailed(true);
        }
      }}
    />
  );
}

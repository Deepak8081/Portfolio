import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/utils";

export function ImageWithSkeleton({
  src,
  alt,
  className,
  wrapperClassName,
  loading = "lazy",
  onLoad,
  onError,
  ...props
}) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div className={cn("relative w-full h-full overflow-hidden", wrapperClassName)}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-slate-800/60 overflow-hidden"
        >
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite] bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        </div>
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        {...props}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        onError={(e) => {
          setLoaded(true);
          onError?.(e);
        }}
        className={cn(
          "transition-opacity duration-300 ease-out",
          loaded ? "opacity-100" : "opacity-0",
          className
        )}
      />
    </div>
  );
}

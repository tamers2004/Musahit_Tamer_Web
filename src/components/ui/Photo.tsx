import { asset } from "../../lib/assets";
import { cn } from "../../lib/utils";

export interface PhotoProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  srcSet?: string;
}

export default function Photo({
  src,
  alt,
  width,
  height,
  position,
  className,
  imgClassName,
  priority = false,
  sizes,
  srcSet,
}: PhotoProps) {
  const resolvedSrcSet = srcSet
    ?.split(",")
    .map((entry) => {
      const [path, descriptor] = entry.trim().split(/\s+/);
      return `${asset(path)} ${descriptor}`;
    })
    .join(", ");

  return (
    <div className={cn("overflow-hidden", className)}>
      <img
        src={asset(src)}
        srcSet={resolvedSrcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        style={position ? { objectPosition: position } : undefined}
        className={cn("h-full w-full object-cover", imgClassName)}
      />
    </div>
  );
}

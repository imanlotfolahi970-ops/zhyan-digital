"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { categoryMap } from "@/lib/categories";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { cn } from "@/lib/utils";
import type { CategorySlug } from "@/types";

interface SmartImageProps {
  src?: string;
  alt: string;
  category: CategorySlug;
  brand: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  fill?: boolean;
  priority?: boolean;
}

/**
 * Product media with a deterministic gradient fallback tile — the catalog
 * stays visually complete even when a photo is missing or fails to load.
 */
export function SmartImage({
  src,
  alt,
  category,
  brand,
  className,
  imgClassName,
  sizes = "(max-width: 768px) 50vw, 25vw",
  fill = true,
  priority = false,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
  }, [src]);
  const meta = categoryMap.get(category);
  const gradient = meta?.gradient ?? ["#0ea5e9", "#6366f1"];
  const showImage = src && !failed;
  const isSvg = !!src && src.endsWith(".svg");

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={
        showImage
          ? undefined
          : {
              backgroundColor: "#F4F8F5",
            }
      }
      role="img"
      aria-label={alt}
    >
      {showImage ? (
        <Image
          src={src}
          alt={alt}
          fill={fill}
          sizes={sizes}
          priority={priority}
          unoptimized={isSvg}
          className={cn(
            "object-cover transition-transform duration-500",
            imgClassName,
          )}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
          <span
            className="flex h-14 w-14 items-center justify-center rounded-2xl"
            style={{
              background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})`,
              boxShadow: `0 10px 30px -10px ${gradient[1]}`,
            }}
          >
            <CategoryIcon name={meta?.icon ?? "smartphone"} className="h-7 w-7 text-white" />
          </span>
          <span className="text-xs font-bold text-ink/80">{brand}</span>
        </div>
      )}
    </div>
  );
}

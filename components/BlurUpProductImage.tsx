"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Layers } from "lucide-react";
import { DEFAULT_BLUR_DATA_URL } from "@/lib/imagePlaceholders";

export interface BlurUpProductImageProps {
  src: string;
  alt: string;
  blurDataUrl?: string;
  sizes?: string;
  className?: string;
}

export default function BlurUpProductImage({
  src,
  alt,
  blurDataUrl = DEFAULT_BLUR_DATA_URL,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw",
  className = "object-contain p-2.5",
}: BlurUpProductImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F5EFE6] to-[#EAD0A8]/55 p-4 text-center"
        role="img"
        aria-label={alt}
      >
        <Layers className="w-7 h-7 text-[#035B6B]/80" />
        <span className="text-xs font-medium text-[#3D555C] line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Warm blurred placeholder backdrop that cross-fades out once the crisp image loads */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-cover bg-center scale-110 blur-lg transition-opacity duration-500 ease-out motion-reduce:transition-none pointer-events-none ${
          isLoaded ? "opacity-0" : "opacity-100"
        }`}
        style={{ backgroundImage: `url("${blurDataUrl}")` }}
      />

      {/* Lazy-loaded Next.js Image with native blurDataURL + smooth blur-up transition */}
      <Image
        src={src}
        alt={alt}
        fill
        loading="lazy"
        decoding="async"
        placeholder="blur"
        blurDataURL={blurDataUrl}
        sizes={sizes}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`${className} transition-[filter,transform,opacity] duration-500 ease-out motion-reduce:transition-none ${
          isLoaded
            ? "blur-0 scale-100 opacity-100"
            : "blur-md scale-[1.04] opacity-85 motion-reduce:blur-0 motion-reduce:scale-100 motion-reduce:opacity-100"
        }`}
      />
    </div>
  );
}

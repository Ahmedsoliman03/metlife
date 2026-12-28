"use client";

import React, { useState } from "react";

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackGradient?: string;
}

export function ResilientImage({
  src,
  alt,
  className = "",
  fallbackGradient = "from-[#071d35] via-[#004f86] to-[#007abc]",
  ...rest
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br ${fallbackGradient} flex items-center justify-center ${className}`}
      >
        <div className="h-12 w-12 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm" />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}

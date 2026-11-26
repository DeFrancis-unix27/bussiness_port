"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

type ProjectImageProps = {
  src: string | null;
  alt: string;
  name: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export default function ProjectImage({
  src,
  alt,
  name,
  className,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority = false,
}: ProjectImageProps) {
  const [failed, setFailed] = useState(false);
  const showFallback = !src || failed;

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-ink-950",
        className,
      )}
    >
      {showFallback ? (
        <div className="absolute inset-0 flex flex-col justify-between p-5 text-white">
          <div
            className="absolute -right-10 -top-12 h-40 w-40 rounded-full border-[24px] border-white/10"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-16 -left-8 h-44 w-44 rounded-full bg-brand-400/20 blur-2xl"
            aria-hidden="true"
          />
          <span className="relative text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">
            Project preview
          </span>{" "}
          <span className="relative max-w-[18rem] font-display text-xl font-semibold leading-tight text-white sm:text-2xl">
            {name}
          </span>
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition duration-500 group-hover:scale-[1.02]"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

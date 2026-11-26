"use client";

import Image from "next/image";
import { useState } from "react";

import { cn, getInitials } from "@/lib/utils";

export default function Avatar({
  src,
  name,
  className,
}: {
  src: string | null;
  name: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const showFallback = !src || failed;

  return (
    <div
      className={cn(
        "relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full bg-accent-100 text-sm font-bold text-accent-800 ring-1 ring-accent-200",
        className,
      )}
    >
      {showFallback ? (
        <span aria-hidden="true">{getInitials(name) || "FD"}</span>
      ) : (
        <Image
          src={src}
          alt=""
          fill
          sizes="48px"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

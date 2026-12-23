"use client";

import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  className?: string;
  /** Texto que se muestra si el archivo aún no existe */
  fallback?: string;
  priority?: boolean;
};

/** Imagen ligera con respaldo: mientras no exista el archivo muestra un bloque neutro. */
export default function Img({ src, alt, className = "", fallback, priority }: Props) {
  const [status, setStatus] = useState<"loading" | "ok" | "failed">("loading");

  if (status === "failed") {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-[#ececef] p-3 text-center text-[13px] font-medium text-mute ${className}`}
      >
        {fallback ?? alt}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      ref={(el) => {
        // load/error pueden dispararse antes de la hidratación
        if (el && el.complete && status === "loading") setStatus(el.naturalWidth > 0 ? "ok" : "failed");
      }}
      onLoad={() => setStatus("ok")}
      onError={() => setStatus("failed")}
      className={`${className} ${status === "loading" ? "invisible" : ""}`}
    />
  );
}

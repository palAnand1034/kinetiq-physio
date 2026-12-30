import { useState } from "react"
import { ImageIcon } from "lucide-react"

export function PhotoFrame({ src, srcSet, sizes, alt, className = "", imageClassName = "", priority = false, caption }) {
  const [hasError, setHasError] = useState(false)

  return (
    <div className={["relative overflow-hidden bg-sage", className].join(" ")}>
      {!hasError ? (
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          className={["h-full w-full object-cover", imageClassName].join(" ")}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onError={() => setHasError(true)}
        />
      ) : (
        <div role="img" aria-label={alt + ". Approved centre imagery to be provided."} className="flex h-full min-h-48 flex-col items-center justify-center gap-3 bg-gradient-to-br from-sage via-background to-brand-light/60 p-6 text-center text-brand">
          <ImageIcon aria-hidden="true" className="size-7 opacity-70" />
          <span className="text-xs font-medium">Approved centre imagery to be provided</span>
        </div>
      )}
      {caption && !hasError && <span className="absolute bottom-3 right-3 rounded-full border border-white/70 bg-background/90 px-2.5 py-1 text-[0.62rem] font-medium text-brand/75 shadow-sm backdrop-blur">{caption}</span>}
    </div>
  )
}


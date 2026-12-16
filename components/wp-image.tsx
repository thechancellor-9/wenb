"use client"

type WPImageProps = {
  src: string
  alt: string
  className?: string
  sizes?: string
  priority?: boolean
}

// Keep WordPress images on their original URLs for reliability.
// Next/Image optimisation is temporarily disabled until every media hostname is verified.
export function WPImage({
  src,
  alt,
  className,
  sizes,
  priority = false,
}: WPImageProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
    />
  )
}

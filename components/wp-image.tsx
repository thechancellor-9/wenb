import Image from "next/image"

type WPImageProps = {
  src: string
  alt: string
  className?: string
  sizes?: string
  priority?: boolean
}

export function WPImage({
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px",
  priority = false,
}: WPImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1600}
      height={1000}
      sizes={sizes}
      quality={75}
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      className={className}
    />
  )
}

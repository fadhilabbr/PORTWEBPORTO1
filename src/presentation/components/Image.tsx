import { useState, type ImgHTMLAttributes } from 'react'

export interface ImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string
  alt: string
  priority?: boolean
  fill?: boolean
}

/**
 * Custom <Image /> component for Vite + React.
 * Note: `next/image` requires the Next.js runtime/server and cannot be imported
 * directly in a Vite + TanStack Router project.
 */
export function Image({
  src,
  alt,
  priority = false,
  fill = false,
  loading,
  decoding = 'async',
  fetchPriority,
  className = '',
  onLoad,
  onError,
  ...props
}: ImageProps) {
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null)
  const isLoaded = loadedSrc === src

  const fillClass = fill ? 'absolute inset-0 h-full w-full' : ''
  const fadeClass = priority
    ? ''
    : `transition-opacity duration-200 ease-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`

  return (
    <img
      key={src}
      src={src}
      alt={alt}
      loading={priority ? 'eager' : (loading ?? 'lazy')}
      decoding={decoding}
      fetchPriority={priority ? 'high' : fetchPriority}
      onLoad={(event) => {
        setLoadedSrc(src)
        onLoad?.(event)
      }}
      onError={(event) => {
        setLoadedSrc(src)
        onError?.(event)
      }}
      className={`${fillClass} ${fadeClass} ${className}`.trim()}
      {...props}
    />
  )
}

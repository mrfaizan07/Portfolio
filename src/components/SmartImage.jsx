import { useState, useRef, useEffect } from 'react'

const SmartImage = ({
  src,
  alt,
  className = '',
  fallback = '🖼️',
  fallbackNode = null,
  eager = false,
}) => {
  const [status, setStatus] = useState(eager ? 'loaded' : 'loading')
  const imgRef = useRef(null)

  useEffect(() => {
    if (eager) {
      setStatus('loaded')
      return
    }
    setStatus('loading')
    const img = imgRef.current
    if (img && img.complete) {
      setStatus(img.naturalWidth > 0 ? 'loaded' : 'error')
    }
  }, [src, eager])

  return (
    <>
      {!eager && status === 'loading' && (
        <div className="absolute inset-0 skeleton-shimmer z-0" aria-hidden="true" />
      )}

      {status !== 'error' ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding={eager ? 'sync' : 'async'}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`${className} transition-opacity duration-300 ${
            eager || status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : (
        fallbackNode || (
          <div className="absolute inset-0 flex items-center justify-center text-4xl bg-white/5">
            {fallback}
          </div>
        )
      )}
    </>
  )
}

export default SmartImage

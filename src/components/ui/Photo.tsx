import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react'
import { cx } from '../../lib/cx'

/*
 * One shared IntersectionObserver for every lazy image on the page. An image
 * gets its real src only when it comes within ~300px of the screen, so the
 * first visit downloads just what's in view, not the browser's generous
 * native lazy-load margin (often 1250–2500px).
 */
const pending = new WeakMap<Element, () => void>()
let observer: IntersectionObserver | null = null

function whenNear(el: Element, cb: () => void) {
  if (typeof IntersectionObserver === 'undefined') {
    cb()
    return () => {}
  }
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        observer!.unobserve(e.target)
        pending.get(e.target)?.()
        pending.delete(e.target)
      }
    },
    { rootMargin: '300px' },
  )
  pending.set(el, cb)
  observer.observe(el)
  return () => {
    observer?.unobserve(el)
    pending.delete(el)
  }
}

export interface LazyImgProps extends ImgHTMLAttributes<HTMLImageElement> {
  /** Load straight away (above the fold, or the open lightbox frame). */
  eager?: boolean
}

/** An <img> that loads only when it nears the screen, then fades in. */
export function LazyImg({ src, srcSet, eager = false, className, onLoad, ...rest }: LazyImgProps) {
  const ref = useRef<HTMLImageElement>(null)
  const [near, setNear] = useState(eager)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (near || !ref.current) return
    return whenNear(ref.current, () => setNear(true))
  }, [near])

  // Catch images that finished (e.g. from cache) before React attached onLoad.
  useEffect(() => {
    const el = ref.current
    if (near && el?.complete && el.naturalWidth) setLoaded(true)
  }, [near])

  return (
    <img
      {...rest}
      ref={ref}
      src={near ? src : undefined}
      srcSet={near ? srcSet : undefined}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      onLoad={(e) => {
        setLoaded(true)
        onLoad?.(e)
      }}
      className={cx('lazy', loaded && 'is-loaded', className)}
    />
  )
}

/** A LazyImg that fills its (positioned) frame, cropped to cover. */
export function Photo({ className, ...rest }: LazyImgProps) {
  return <LazyImg {...rest} className={cx('photo', className)} />
}

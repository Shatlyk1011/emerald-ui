'use client'

/**
 * @author: @shatlyk1011
 * @description: Scroll-driven gallery sweep — images cascade from the right with staggered rotation,
 *               sweep horizontally with a random vertical bounce, then scale out as the user scrolls.
 * @version: 2.0.0
 * @date: 2026-07-09
 * @license: MIT
 * @website: https://emerald-ui.com
 */
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

// ─── Default images ────────────────────────────────────────────────────────────

const DEFAULT_IMAGES = [
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80',
  'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=600&q=80',
  'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600&q=80',
  'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80',
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&q=80',
  'https://images.unsplash.com/photo-1491555103944-7c647fd857e6?w=600&q=80',
  'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=600&q=80',
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80',
  'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=600&q=80',
  'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=600&q=80',
  'https://images.unsplash.com/photo-1504700610630-ac6aba3536d3?w=600&q=80',
]

// ─── Types ─────────────────────────────────────────────────────────────────────

interface ScrollGallerySweepProps {
  /** Array of image URLs to display. Defaults to built-in nature photos. */
  images?: string[]
  /** Width of each image as a CSS value, e.g. "22%" or "180px". @default "22%" */
  imageSize?: string
  /** Total scroll distance as a multiple of the viewport height. @default 5 */
  scrollMultiplier?: number
  /** How much vertical scatter to apply mid-sweep (in percent units). @default 120 */
  verticalScatter?: number
  /** Extra className applied to the root section element. */
  className?: string
}

// ─── Component ─────────────────────────────────────────────────────────────────

export default function ScrollGallerySweep({
  images = DEFAULT_IMAGES,
  imageSize = '22%',
  scrollMultiplier = 5,
  verticalScatter = 120,
  className,
}: ScrollGallerySweepProps) {
  const rootRef = useRef<HTMLElement | null>(null)
  const pinHeightRef = useRef<HTMLDivElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mediaRefs = useRef<(HTMLImageElement | null)[]>([])

  useGSAP(
    () => {
      const root = rootRef.current
      const pinHeight = pinHeightRef.current
      const container = containerRef.current
      const medias = mediaRefs.current.filter(Boolean) as HTMLImageElement[]

      if (!root || !pinHeight || !container || !medias.length) return

      const scrollConfig = {
        trigger: pinHeight,
        start: 'top top',
        end: 'bottom bottom',
      }

      // Pin the viewport container while scroll distance is consumed
      ScrollTrigger.create({ ...scrollConfig, pin: container })

      // Master timeline scrubbed to scroll position
      const tl = gsap.timeline({
        scrollTrigger: { ...scrollConfig, scrub: 1 },
        defaults: { stagger: 0.08 },
      })

      // Phase 1 — Enter: images scale up with a slight random rotation
      tl.fromTo(
        medias,
        { scale: 0, rotation: () => (Math.random() - 0.5) * 24, opacity: 0 },
        {
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'back.out(1.4)',
        }
      )

      // Phase 2 — Sweep: images fly across with vertical scatter + rotation
      tl.to(medias, {
        xPercent: 100,
        x: () => -1.5 * window.innerWidth,
        yPercent: () => (Math.random() - 0.5) * verticalScatter,
        rotation: () => (Math.random() - 0.5) * 30,
        duration: 1,
        ease: 'power2.inOut',
      })

      // Phase 3 — Exit: images scale and fade out
      tl.to(
        medias,
        {
          scale: 0,
          opacity: 0,
          yPercent: 0,
          duration: 0.5,
          ease: 'power2.in',
        },
        '<+=0.5'
      )

      return () => {
        ScrollTrigger.getAll().forEach((st) => st.kill())
      }
    },
    { scope: rootRef, dependencies: [images, imageSize, verticalScatter] }
  )

  return (
    <section
      ref={rootRef}
      className={cn('relative w-full overflow-hidden', className)}
    >
      {/* Scroll height spacer — controls total animation scroll distance */}
      <div
        ref={pinHeightRef}
        style={{ height: `${scrollMultiplier * 100}vh` }}
        className='relative'
      >
        {/* Pinned viewport — stays fixed while scroll height is consumed */}
        <div
          ref={containerRef}
          className='relative flex h-svh w-full items-center justify-end overflow-hidden px-12 max-md:px-6'
        >
          {images.map((src, i) => (
            <img
              key={src + i}
              ref={(el) => {
                mediaRefs.current[i] = el
              }}
              src={src}
              alt={`Gallery image ${i + 1}`}
              loading='lazy'
              className='absolute right-8 aspect-square object-cover'
              style={{
                width: imageSize,
                willChange: 'transform, opacity',
                transform: 'scale(0)',
                opacity: 0,
                borderRadius: '0.75rem',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

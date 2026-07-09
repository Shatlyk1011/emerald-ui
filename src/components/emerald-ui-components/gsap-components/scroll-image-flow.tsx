'use client'

/**
 * @author: @shatlyk1011
 * @description: Scroll-driven image flow gallery — images cascade in, sweep horizontally with random vertical bounces, then exit
 * @version: 1.0.0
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

// ─── Image data ───────────────────────────────────────────────────────────────

const SCROLL_IMAGES = [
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

// ─── Types ────────────────────────────────────────────────────────────────────

interface ScrollImageFlowProps {
  className?: string
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function ScrollImageFlow({ className }: ScrollImageFlowProps) {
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

      // Pin the container during scroll
      ScrollTrigger.create({
        trigger: pinHeight,
        start: 'top top',
        end: 'bottom bottom',
        pin: container,
      })

      // Build the animation timeline scrubbed to scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinHeight,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
        defaults: {
          stagger: 0.1,
        },
      })

      // Phase 1: Images enter with a scale-up from the right edge
      tl.to(medias, {
        xPercent: 100,
        x: -1.5 * window.innerWidth,
        ease: 'none',
        duration: 1,
      })

      // Phase 2: Random vertical bounce mid-sweep
      tl.to(
        medias,
        {
          yPercent: () => (Math.random() - 0.5) * 160,
          scale: 1,
          duration: 0.5,
          ease: 'power1.inOut',
        },
        '<'
      )

      // Phase 3: Settle back and scale out
      tl.to(
        medias,
        {
          yPercent: 0,
          scale: 0,
          duration: 0.5,
          ease: 'power1.inOut',
        },
        '<+=0.5'
      )

      return () => {
        ScrollTrigger.getAll().forEach((st) => st.kill())
      }
    },
    { scope: rootRef }
  )

  return (
    <section
      ref={rootRef}
      className={cn(
        'relative w-full overflow-hidden bg-zinc-950 text-zinc-100',
        className
      )}
    >
      {/* Ambient gradient background */}
      <div className='absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,119,198,0.3),transparent)]' />

      {/* Fixed scroll indicator */}
      <p className='text-muted-foreground/60 fixed top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 text-xs font-medium tracking-[0.3em] uppercase'>
        Scroll
      </p>

      {/* Scroll height spacer — 500vh gives 5× the viewport scroll distance */}
      <div ref={pinHeightRef} className='relative h-[500vh]'>
        {/* Pinned container — stays fixed while scroll height is consumed */}
        <div
          ref={containerRef}
          className='relative flex h-svh w-full items-center justify-end overflow-hidden px-12 max-md:px-6'
        >
          {/* Images start invisible (scale 0) and animate in/out on scroll */}
          {SCROLL_IMAGES.map((src, i) => (
            <img
              key={i}
              ref={(el) => {
                mediaRefs.current[i] = el
              }}
              src={src}
              alt={`Gallery image ${i + 1}`}
              className='absolute h-auto object-contain'
              style={{
                width: '22%',
                aspectRatio: '1',
                objectFit: 'contain',
                transform: 'scale(0)',
                right: '2rem',
                willChange: 'transform',
              }}
              loading='lazy'
            />
          ))}
        </div>
      </div>

      {/* Caption at the bottom of the section */}
      <div className='absolute right-0 bottom-8 left-0 z-20 px-12 text-center max-md:px-6'>
        <p className='text-muted-foreground/50 text-sm font-light tracking-wide'>
          A scroll-scrubbed image cascade with GSAP ScrollTrigger
        </p>
      </div>
    </section>
  )
}

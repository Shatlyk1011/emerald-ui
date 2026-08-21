'use client'

/**
 * @author: @shatlyk1011
 * @description: A pinned, horizontally scrolling text rail with letter-by-letter reveals.
 * @version: 1.0.0
 * @date: 2026-08-20
 * @license: MIT
 * @website: https://emerald-ui.com
 */
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

interface PinnedTextRailProps {
  className?: string
  lines?: string[]
}

const DEFAULT_LINES = [
  'Ideas become visible',
  'Motion makes meaning',
  'Build what feels alive',
]

export default function PinnedTextRail({
  className,
  lines = DEFAULT_LINES,
}: PinnedTextRailProps) {
  const rootRef = useRef<HTMLElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const linesRef = useRef<HTMLDivElement | null>(null)
  const letterRefs = useRef<HTMLSpanElement[]>([])

  useGSAP(
    () => {
      const container = containerRef.current
      const rail = linesRef.current
      const letters = letterRefs.current
      if (!container || !rail || !letters.length) return

      const distance = Math.max(0, rail.scrollWidth - window.innerWidth)
      if (!distance) return

      gsap.set(letters, { autoAlpha: 0, xPercent: -100 })
      const scrollTween = gsap.to(rail, {
        x: -distance,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: true,
          start: 'top top',
          end: `+=${distance}`,
        },
      })

      letters.forEach((letter) => {
        gsap.to(letter, {
          autoAlpha: 1,
          xPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: letter,
            containerAnimation: scrollTween,
            start: 'left 90%',
            end: `+=${letter.offsetWidth}`,
            scrub: true,
          },
        })
      })

      return () => scrollTween.scrollTrigger?.kill()
    },
    { scope: rootRef, dependencies: [lines] }
  )

  return (
    <section
      ref={rootRef}
      className={cn(
        'bg-background text-foreground relative w-full overflow-hidden',
        className
      )}
      aria-label='Pinned text rail animation'
    >
      <div
        ref={containerRef}
        className='relative flex h-svh w-full flex-col justify-end pb-[max(3rem,8vh)]'
      >
        <div className='absolute top-0 left-0 flex items-center gap-4 p-6 sm:p-10'>
          <div className='bg-primary text-primary-foreground grid size-16 place-items-center rounded-2xl text-2xl font-semibold shadow-lg sm:size-20'>
            E
          </div>
          <p className='text-muted-foreground font-mono text-[10px] leading-relaxed tracking-[0.18em] uppercase sm:text-xs'>
            <span className='text-foreground block'>Emerald studio</span>
            <span className='block'>Signals in motion</span>
          </p>
        </div>

        <div
          ref={linesRef}
          className='w-max px-[100vw] text-[clamp(4.5rem,11vw,11rem)] leading-[0.88] font-semibold tracking-[-0.07em] whitespace-nowrap uppercase'
        >
          {lines.map((line, lineIndex) => (
            <p className='m-0' key={`${line}-${lineIndex}`}>
              {Array.from(line).map((character, index) =>
                character === ' ' ? (
                  <span aria-hidden='true' key={`${lineIndex}-${index}`}>
                    &nbsp;
                  </span>
                ) : (
                  <span
                    className='inline-block overflow-hidden'
                    key={`${lineIndex}-${index}`}
                  >
                    <span
                      ref={(node) => {
                        if (node) letterRefs.current.push(node)
                      }}
                      className='inline-block'
                    >
                      {character}
                    </span>
                  </span>
                )
              )}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}

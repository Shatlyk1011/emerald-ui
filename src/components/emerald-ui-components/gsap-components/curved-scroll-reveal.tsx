'use client'

/**
 * @author: @shatlyk1011
 * @description: Scroll-driven text reveal along a stack of SVG arcs
 * @version: 1.1.0
 * @date: 2026-11-26
 * @license: MIT
 * @website: https://emerald-ui.com
 */
import { useId, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface CurvedScrollRevealProps {
  /** A single phrase repeats on five arcs. An array gives each arc its own line. */
  text?: string | readonly string[]
  className?: string
}

export default function CurvedScrollReveal({
  text = 'Ideas become visible when you give them room to move',
  className,
}: CurvedScrollRevealProps) {
  const scene = useRef<HTMLElement>(null)
  const pathId = useId()
  const lines = typeof text === 'string' ? Array<string>(5).fill(text) : text
  const hasText = lines.some((line) => line.trim())

  useGSAP(
    () => {
      const section = scene.current
      if (!section) return

      const path = section.querySelector('path')!
      const maxLength = path.getTotalLength() - 24
      section.querySelectorAll('textPath').forEach((label) => {
        if (label.getComputedTextLength() > maxLength) {
          gsap.set(label, { attr: { textLength: maxLength } })
        }
      })

      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const arcs = section.querySelectorAll<SVGGElement>('[data-arc]')
        const timeline = gsap.timeline({
          defaults: { duration: 1, ease: 'none' },
          scrollTrigger: {
            trigger: section,
            start: 'center center',
            end: () => '+=' + section.clientHeight * arcs.length,
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
          },
        })

        arcs.forEach((arc, index) => {
          timeline
            .from(arc, { rotation: 12, svgOrigin: '420 120' }, index)
            .from(arc.querySelector('rect'), { attr: { width: 0 } }, index)
        })
      })
      return () => media.revert()
    },
    { scope: scene, dependencies: [text], revertOnUpdate: true }
  )

  if (!hasText) return null

  return (
    <div className='w-full'>
      <section
        ref={scene}
        className={cn(
          'relative grid h-svh w-full place-items-center overflow-hidden bg-slate-950 text-cyan-100',
          className
        )}
      >
        <p className='sr-only'>
          {typeof text === 'string' ? text : text.join(' ')}
        </p>
        <p
          aria-hidden='true'
          className='absolute top-8 text-xs tracking-[0.3em] uppercase motion-reduce:hidden'
        >
          Scroll to reveal
        </p>
        <svg
          aria-hidden='true'
          viewBox={`-30 0 900 ${220 + (lines.length - 1) * 64}`}
          className='h-3/4 w-11/12 max-w-4xl'
        >
          <defs>
            <path id={pathId} d='M0 150 Q420 -30 840 150' />
          </defs>
          {lines.map((line, index) => {
            const clipId = `${pathId}-clip-${index}`
            const scale = 1 - (0.24 * index) / Math.max(1, lines.length - 1)
            return (
              <g
                key={index}
                transform={`translate(${420 * (1 - scale)} ${64 * index}) scale(${scale})`}
              >
                <g data-arc=''>
                  <defs>
                    <clipPath id={clipId} clipPathUnits='objectBoundingBox'>
                      <rect width='1' height='1' />
                    </clipPath>
                  </defs>
                  <use
                    href={`#${pathId}`}
                    fill='none'
                    stroke='currentColor'
                    strokeOpacity='.15'
                  />
                  <text
                    fontSize='52'
                    fill='currentColor'
                    textAnchor='middle'
                    clipPath={`url(#${clipId})`}
                  >
                    <textPath
                      href={`#${pathId}`}
                      startOffset='50%'
                      lengthAdjust='spacingAndGlyphs'
                    >
                      {line}
                    </textPath>
                  </text>
                </g>
              </g>
            )
          })}
        </svg>
      </section>
    </div>
  )
}

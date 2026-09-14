'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

export default function CurvedScrollReveal({
  className,
  text = 'Ideas become visible when you give them room to move',
}: {
  className?: string
  text?: string
}) {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const arcs = gsap.utils.toArray<SVGGElement>('[data-arc]', root.current)
      const master = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: '+=500%',
          pin: true,
          scrub: 1,
        },
      })
      arcs.forEach((arc, index) => {
        const path = arc.querySelector('path')
        const label = arc.querySelector('textPath')
        if (!path || !label) return
        const content = label.textContent || ''
        label.textContent = ''
        master.to(
          arc,
          {
            rotation: 0,
            transformOrigin: '50% 50%',
            duration: 2,
            ease: 'power2.inOut',
            onUpdate: () => {
              label.textContent = content.slice(
                0,
                Math.floor(
                  master.progress() * content.length * arcs.length -
                    index * content.length
                )
              )
            },
          },
          index * (1 / arcs.length)
        )
      })
      return () => master.kill()
    },
    { scope: root }
  )
  return (
    <section
      ref={root}
      className={cn(
        'relative flex h-screen items-center justify-center overflow-hidden bg-slate-950 text-cyan-100',
        className
      )}
    >
      <p className='absolute top-8 text-sm tracking-[0.35em] text-cyan-200/60 uppercase'>
        Scroll to reveal
      </p>
      <div className='w-[min(78vw,52rem)]'>
        <svg viewBox='0 0 845 80' className='overflow-visible'>
          <defs>
            <path
              id='curved-scroll-path'
              d='M0 74C135 25 278 0 423 0s288 25 422 74'
            />
          </defs>
          {[0, 1, 2, 3, 4].map((i) => (
            <g
              key={i}
              data-arc
              style={{
                transform: `rotate(${20 + i * 8}deg) scale(${1 - i * 0.1})`,
              }}
            >
              <use
                href='#curved-scroll-path'
                fill='none'
                stroke='currentColor'
                strokeOpacity='.12'
              />
              <text
                fontSize={Math.round(65 / (1 - i * 0.1))}
                fill='currentColor'
              >
                <textPath href='#curved-scroll-path'>{text}</textPath>
              </text>
            </g>
          ))}
        </svg>
      </div>
    </section>
  )
}

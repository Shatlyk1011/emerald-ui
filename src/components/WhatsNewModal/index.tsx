import { ArrowRight, Sparkles, Waves, X } from 'lucide-react'
import Link from 'next/link'
import { Button } from '../ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog'

const UPDATES = [
  {
    id: '13',
    date: '2026-09-14',
    title: 'Curved Scroll Reveal',
    description: 'Reveal custom text along curved SVG paths as you scroll.',
    link: '/docs/gsap/components/curved-scroll-reveal',
  },
  {
    id: '12',
    date: '2026-07-09',
    title: 'Scroll Gallery Sweep',
    description:
      'Images cascade in from the edge with staggered rotation, sweep horizontally with vertical scatter, and scale out as the page scrolls',
    link: '/docs/gsap/components/scroll-gallery-sweep',
  },
  {
    id: '11',
    date: '2026-06-22',
    title: 'Scroll Float',
    description:
      'Pinned editorial titles release their letters upward as the page scrolls',
    link: '/docs/gsap/components/scroll-float',
  },
  {
    id: '10',
    date: '2026-06-07',
    title: 'Vanishing Mouse Trail',
    description:
      'A mouse-driven image trail that spawns image frames and sends them backward in 3D space until they vanish',
    link: '/docs/gsap/components/vanishing-mouse-trail',
  },
  {
    id: '9',
    date: '2026-06-07',
    title: 'Title Mask Effect — Hover Trigger',
    description:
      'Extended Title Mask Effect with an optional hover trigger mode alongside the existing scroll-driven animation',
    link: '/docs/gsap/components/title-mask-effect',
  },
  {
    id: '8',
    date: '2026-06-05',
    title: 'Pinned Scroll Fan',
    description:
      'A scroll-pinned editorial fan gallery — stacked cards that rotate and reveal through an arc as you scroll',
    link: '/docs/gsap/components/pinned-scroll-fan',
  },
  {
    id: '7',
    date: '2026-06-05',
    title: 'Perspective Story Card',
    description:
      'A cursor-reactive perspective card layered over oversized editorial typography',
    link: '/docs/gsap/components/perspective-story-card',
  },
  {
    id: '6',
    date: '2026-06-04',
    title: 'Title Mask Effect',
    description:
      'A scroll-triggered, smoothly animated title mask effect using GSAP and ScrollTrigger',
    link: '/docs/gsap/components/title-mask-effect',
  },
  {
    id: '5',
    date: '2026-06-03',
    title: 'Add Privacy Page',
    description: 'Add privacy policy page with github link',
    link: '/privacy-policy',
  },
  {
    id: '4',
    date: '2026-06-02',
    title: 'Site Update',
    description: 'Updated main page UI.',
  },
  {
    id: '3',
    date: '2026-04-30',
    title: 'Voice Record Components',
    description:
      'A dynamic voice recorder component with waveform visualization',
    link: '/docs/components/voice-record',
  },
  {
    id: '2',
    date: '2026-04-20',
    title: 'Tooltip Cat Component',
    description: 'A playful cat tooltip component that sleeps until hovered',
    link: '/docs/components/tooltip-cat',
  },
  {
    id: '1',
    date: '2026-04-16',
    title: 'Projects Section',
    description:
      'A scroll-triggered, smoothly animated projects section using GSAP and ScrollTrigger. It highlights items one by one with a parallax feel',
    link: '/docs/gsap/components/gsap-projects-section',
  },
]

const [latestUpdate, ...previousUpdates] = UPDATES
const updateDate = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeZone: 'UTC',
})

export default function WhatsNewModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className='bg-foreground text-background hover:bg-foreground/90 fixed right-4 bottom-4 z-40 h-11 rounded-full shadow-md sm:right-10 sm:bottom-10'>
          <Sparkles aria-hidden='true' className='size-4' />
          What&apos;s New
        </Button>
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        className='text-foreground max-sm:data-[state=closed]:slide-out-to-bottom-4 max-sm:data-[state=closed]:zoom-out-100 max-sm:data-[state=open]:slide-in-from-bottom-4 max-sm:data-[state=open]:zoom-in-100 top-auto bottom-0 left-0 flex max-h-[calc(100dvh-1rem)] w-full translate-x-0 translate-y-0 flex-col gap-0 overflow-hidden rounded-t-3xl rounded-b-none border-b-0 p-0 shadow-2xl motion-reduce:data-[state=closed]:animate-none motion-reduce:data-[state=open]:animate-none max-sm:max-w-none sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:max-h-[min(42rem,calc(100dvh-3rem))] sm:max-w-xl sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl sm:border-b'
      >
        <DialogHeader className='border-border shrink-0 flex-row items-center gap-3.5 border-b px-5 py-4 text-left sm:px-6'>
          <span className='bg-primary/10 text-primary grid size-10 shrink-0 place-items-center rounded-xl'>
            <Sparkles aria-hidden='true' className='size-5' />
          </span>
          <div className='min-w-0 flex-1'>
            <DialogTitle className='text-xl tracking-tight'>
              What&apos;s New
            </DialogTitle>
            <DialogDescription className='mt-1 text-xs sm:text-sm'>
              The latest additions to Emerald UI.
            </DialogDescription>
          </div>
          <DialogClose asChild>
            <Button
              variant='ghost'
              size='icon-lg'
              className='text-muted-foreground size-11 rounded-xl'
            >
              <X aria-hidden='true' className='size-5' />
              <span className='sr-only'>Close updates</span>
            </Button>
          </DialogClose>
        </DialogHeader>

        <div className='scrollbar-thin min-h-0 overflow-y-auto overscroll-y-contain px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6'>
          <section className='border-primary/20 bg-primary/5 relative isolate overflow-hidden rounded-2xl border p-4 sm:p-5'>
            <Waves
              aria-hidden='true'
              strokeWidth={0.65}
              className='text-primary/15 pointer-events-none absolute -right-5 -bottom-10 -z-10 size-40 -rotate-12 sm:size-48'
            />
            <div className='text-primary mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs'>
              <span className='bg-background rounded-full px-2.5 py-1 font-semibold ring-1 ring-current/20 ring-inset'>
                Latest release
              </span>
              <time dateTime={latestUpdate.date} className='font-mono'>
                {updateDate.format(new Date(latestUpdate.date))}
              </time>
            </div>
            <h3 className='text-xl leading-tight font-semibold tracking-tight sm:text-2xl'>
              {latestUpdate.title}
            </h3>
            <p className='text-muted-foreground mt-1.5 max-w-[37ch] text-sm leading-relaxed'>
              {latestUpdate.description}
            </p>
            {latestUpdate.link && (
              <DialogClose asChild>
                <Button asChild className='mt-4 h-11 rounded-lg sm:h-9'>
                  <Link href={latestUpdate.link}>
                    View component
                    <ArrowRight aria-hidden='true' className='size-4' />
                  </Link>
                </Button>
              </DialogClose>
            )}
          </section>

          <h3 className='text-muted-foreground mt-6 mb-2 px-2 text-xs font-semibold tracking-wide'>
            Earlier updates
          </h3>
          <ul className='divide-border divide-y'>
            {previousUpdates.map((update) => {
              const titleId = `whats-new-update-${update.id}`
              const summary = (
                <div className='min-w-0 flex-1'>
                  <time
                    dateTime={update.date}
                    className='text-muted-foreground font-mono text-xs'
                  >
                    {updateDate.format(new Date(update.date))}
                  </time>
                  <h4
                    id={titleId}
                    className='group-hover:text-primary mt-1 text-sm leading-snug font-semibold'
                  >
                    {update.title}
                  </h4>
                  <p className='text-muted-foreground mt-1 text-sm leading-relaxed'>
                    {update.description}
                  </p>
                </div>
              )

              return (
                <li key={update.id} className='py-1'>
                  {update.link ? (
                    <DialogClose asChild>
                      <Link
                        href={update.link}
                        aria-labelledby={titleId}
                        className='group hover:bg-muted/60 focus-visible:ring-ring flex items-center gap-4 rounded-xl px-2 py-2.5 outline-none focus-visible:ring-2 focus-visible:ring-inset'
                      >
                        {summary}
                        <ArrowRight
                          aria-hidden='true'
                          className='text-muted-foreground group-hover:text-primary size-4 shrink-0'
                        />
                      </Link>
                    </DialogClose>
                  ) : (
                    <div className='px-2 py-2.5'>{summary}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  )
}

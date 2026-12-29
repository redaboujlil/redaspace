import Image from 'next/image'
import { Download } from 'lucide-react'

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-end gap-12 px-6 pt-10 md:grid-cols-[1.25fr_1fr] md:px-10 md:pt-16">
      <div className="flex flex-col gap-6 pb-12 md:pb-20" data-parallax="0.12">
        <h1 className="font-display text-[22vw] uppercase leading-none tracking-tight text-foreground md:text-[9.5rem] lg:text-[12.5rem]">
          <span className="line-mask">
            <span
              style={{ fontSize: '70px', letterSpacing: '0.009em', fontWeight: 200, whiteSpace: 'pre-line' }}
            >
              {'Reda\nBOUJLIL'}
            </span>
          </span>
        </h1>
        <p
          className="rise wrap-anywhere text-xs font-medium uppercase tracking-[0.3em] text-primary md:text-sm"
          style={{ animationDelay: '450ms', fontSize: '34px', fontWeight: 900 }}
        >
          Video & Performance Analyst
        </p>
        <p
          className="rise max-w-md text-pretty leading-relaxed text-muted-foreground"
          style={{ animationDelay: '580ms' }}
        >
          I turn match footage and data into clear tactical insight helping coaches prepare, players develop, and
          youth talent reach the next level in Moroccan football and basketball.
        </p>
        <a
          href="/my-cv.pdf"
          download="Reda-Boujlil-CV.pdf"
          className="rise group inline-flex w-fit items-center gap-3 border border-primary bg-primary px-6 py-3.5 text-xs font-medium uppercase tracking-[0.25em] text-primary-foreground transition-colors duration-300 hover:bg-transparent hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          style={{ animationDelay: '680ms' }}
        >
          Download CV
          <Download
            className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>
        <span className="grow-x mt-2 h-0.5 w-16 bg-primary" style={{ animationDelay: '750ms' }} aria-hidden="true" />
      </div>

      <div className="group relative mx-auto aspect-[4/5] w-full max-w-md">
        <div
          className="circle-in absolute right-0 top-[8%] aspect-square w-[82%] rounded-full bg-primary"
          data-parallax="-0.18"
          aria-hidden="true"
        />
        <div className="portrait-in absolute bottom-0 left-0 h-[92%] w-[80%] overflow-hidden rounded-t-full">
          <Image
            src="/images/reda.jpeg"
            alt="Portrait of Reda Boujlil with arms crossed"
            fill
            priority
            sizes="(min-width: 768px) 360px, 80vw"
            className="object-cover object-top grayscale transition-[filter,transform] duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
          />
        </div>
      </div>
    </section>
  )
}

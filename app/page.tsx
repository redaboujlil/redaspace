import { Contact } from '@/components/contact'
import { CurrentYear } from '@/components/current-year'
import { Education } from '@/components/education'
import { Experience } from '@/components/experience'
import { Hero } from '@/components/hero'
import { ScrollMarquee } from '@/components/scroll-marquee'
import { ScrollReveal } from '@/components/scroll-reveal'
import { ScrollToTop } from '@/components/scroll-to-top'
import { SiteHeader } from '@/components/site-header'
import { SkillsImpact } from '@/components/skills-impact'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ScrollMarquee />
        <Experience />
        <SkillsImpact />
        <Education />
        <ScrollMarquee reverse words={['Prepare', 'Analyse', 'Develop', 'Win', 'Rabat', 'Morocco']} />
        <Contact />
      </main>
      <ScrollReveal />
      <ScrollToTop />
      <footer className="mx-auto flex max-w-6xl justify-between px-6 py-6 pr-20 text-xs uppercase tracking-widest text-muted-foreground md:pr-24 md:pl-10">
        <span>
          © <CurrentYear /> Reda Boujlil
        </span>
        <span>Made in Morocco</span>
      </footer>
    </>
  )
}

import { Contact } from '@/components/contact'
import { CurrentYear } from '@/components/current-year'
import { Education } from '@/components/education'
import { Experience } from '@/components/experience'
import { Hero } from '@/components/hero'
import { IntroLoader } from '@/components/intro-loader'
import { ScrollMarquee } from '@/components/scroll-marquee'
import { ScrollReveal } from '@/components/scroll-reveal'
import { SiteHeader } from '@/components/site-header'
import { SkillsImpact } from '@/components/skills-impact'

export default function Page() {
  return (
    <>
      <IntroLoader />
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
      <footer className="mx-auto flex max-w-6xl justify-between px-6 py-6 text-xs uppercase tracking-widest text-muted-foreground md:px-10">
        <span>
          © <CurrentYear /> Reda Boujlil
        </span>
        <span>Made in Morocco</span>
      </footer>
    </>
  )
}

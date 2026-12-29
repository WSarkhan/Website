import { AboutSection } from '../components/organisms/AboutSection'
import { ContactSection } from '../components/organisms/ContactSection'
import { Footer } from '../components/organisms/Footer'
import { Header } from '../components/organisms/Header'
import { Hero } from '../components/organisms/Hero'
import { WorkGrid } from '../components/organisms/WorkGrid'

export function HomePage() {
  return (
    <>
      <a
        className="fixed top-2 left-3 z-20 -translate-y-20 rounded-lg border-2 border-accent bg-page px-4 py-2 text-accent underline focus:translate-y-0"
        href="#main-content"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <WorkGrid />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

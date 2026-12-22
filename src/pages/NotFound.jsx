import { Link } from 'react-router-dom'
import PageTransition from '../components/layout/PageTransition.jsx'
import Kicker from '../components/ui/Kicker.jsx'
import { CtaButton } from '../components/ui/CtaButton.jsx'

export default function NotFound() {
  return (
    <PageTransition>
      <section className="container-offora pt-44 pb-32 sm:pt-56 sm:pb-48">
        <Kicker>404</Kicker>
        <h1 className="font-display max-w-3xl text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-bone sm:text-6xl">
          We can’t find that page.
        </h1>
        <p className="mt-8 max-w-md text-base leading-relaxed text-mute">
          The link may be old or mistyped. Head home, or tell us what you were looking for.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <CtaButton as={Link} to="/" className="normal-case tracking-normal">
            Back to Home
          </CtaButton>
          <CtaButton as={Link} to="/contact" variant="outline" className="normal-case tracking-normal">
            Contact Us
          </CtaButton>
        </div>
      </section>
    </PageTransition>
  )
}

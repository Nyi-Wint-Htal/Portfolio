import { Seo } from '../components/Seo'
import { ButtonLink } from '../components/ui/ButtonLink'
import { RiseText, Reveal } from '../components/ui/Reveal'

export default function NotFound() {
  return (
    <section className="shell grid min-h-[80svh] content-center pt-32">
      <Seo title="Not found" description="This page doesn’t exist." />
      <meta name="robots" content="noindex" />
      <Reveal className="eyebrow mb-6">Error 404</Reveal>
      <RiseText
        as="h1"
        className="display display-xl"
        lines={[
          <span key="a">
            4<span className="text-accent">0</span>4
          </span>,
          <span key="b" className="outline-text">
            No page here.
          </span>,
        ]}
      />
      <Reveal className="mt-10 flex flex-wrap gap-3" delay={200}>
        <ButtonLink to="/">Back home</ButtonLink>
        <ButtonLink to="/projects" variant="ghost">
          See the work
        </ButtonLink>
      </Reveal>
    </section>
  )
}

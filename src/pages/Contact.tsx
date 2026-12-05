import { Seo } from '../components/Seo'
import { ContactPanel } from '../components/home/ContactPanel'
import { Reveal } from '../components/ui/Reveal'
import { site } from '../config/site'
import { useLocalTime } from '../lib/useLocalTime'

export default function Contact() {
  const time = useLocalTime('Asia/Bangkok')
  return (
    <>
      <Seo title="Contact" description="Get in touch with Phoenix for freelance projects and internships — by email, GitHub or LinkedIn." />
      <div className="pt-4 md:pt-8">
        <ContactPanel index="Contact" label="Freelance · Internships" headingLevel="h1" />
      </div>
      <section aria-label="Practical details" className="shell mt-20">
        <Reveal as="dl" className="grid gap-px overflow-hidden border border-line-2 bg-line-2 sm:grid-cols-3">
          {[
            { k: 'Based in', v: site.location },
            { k: 'Local time', v: `${time} ICT (UTC+7)` },
            { k: 'Open to', v: 'Freelance · Internships' },
          ].map((d) => (
            <div key={d.k} className="bg-bg p-6">
              <dt className="eyebrow mb-2">{d.k}</dt>
              <dd className="display text-2xl tabular-nums">{d.v}</dd>
            </div>
          ))}
        </Reveal>
      </section>
    </>
  )
}

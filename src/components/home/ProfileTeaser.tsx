import { Fragment } from 'react'
import { ButtonLink } from '../ui/ButtonLink'
import { Reveal, RiseText } from '../ui/Reveal'

export function ProfileTeaser() {
  return (
    <section aria-label="Profile" className="relative mt-32 overflow-hidden border-y border-line-2 bg-bg-2 py-24 md:mt-44 md:py-36">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
      <div className="shell relative grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <Reveal className="mb-6 flex items-center gap-3">
            <span className="idx">04</span>
            <span className="h-px w-10 bg-line-2" aria-hidden />
            <span className="eyebrow">Profile</span>
          </Reveal>
          <RiseText
            as="h2"
            className="display display-md"
            lines={[
              'From a calculator',
              'to a tested,',
              <Fragment key="1">
                multi-role <span className="text-accent">platform.</span>
              </Fragment>,
            ]}
          />
        </div>
        <Reveal className="flex flex-col justify-end gap-6 md:col-span-5" delay={200}>
          <p className="prose-body">
            My public repositories read like a logbook. The first ones practise React state and keyboard events. Then come APIs, routing and
            authentication. Then C#, raw SQL and transactions — and finally a multi-role .NET platform with CI, Docker and an integration test
            suite, alongside an AI app with careful safety boundaries.
          </p>
          <p className="prose-body">I like seeing the whole system, and I keep learning by building the next, slightly harder thing.</p>
          <div>
            <ButtonLink to="/about" variant="ghost">
              Read the full story
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

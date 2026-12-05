import { Seo } from '../components/Seo'
import { Approach } from '../components/home/Approach'
import { ContactPanel } from '../components/home/ContactPanel'
import { FeaturedWork } from '../components/home/FeaturedWork'
import { Hero } from '../components/home/Hero'
import { ProfileTeaser } from '../components/home/ProfileTeaser'
import { StackMarquee } from '../components/home/StackMarquee'
import { Toolbox } from '../components/home/Toolbox'

export default function Home() {
  return (
    <>
      <Seo />
      <Hero />
      <StackMarquee />
      <FeaturedWork />
      <Approach />
      <Toolbox />
      <ProfileTeaser />
      <ContactPanel />
    </>
  )
}

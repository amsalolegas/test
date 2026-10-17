import Hero from './components/Hero'
import OurStory from './components/OurStory'
import ChannelPreview from './components/ChannelPreview'
import AcademyTeaser from './components/AcademyTeaser'
import TowerLimitedEdition from './components/TowerLimitedEdition'
import NewsletterForm from './components/NewsletterForm'
import Footer from './components/Footer'

export default function App() {
  return (
    <div dir="rtl">
      <Hero />
      <OurStory />
      <ChannelPreview />
      <AcademyTeaser />
      <TowerLimitedEdition />
      <NewsletterForm />
      <Footer />
    </div>
  )
}

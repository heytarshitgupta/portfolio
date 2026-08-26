import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import SkillsSection from '@/components/sections/SkillsSection'
import DSASection from '@/components/sections/DSASection'
import GallerySection from '@/components/sections/GallerySection'
import CertificationsSection from '@/components/sections/CertificationsSection'
import ShippingSection from '@/components/sections/ShippingSection'
import ContactSection from '@/components/sections/ContactSection'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <DSASection />
      <GallerySection />
      <CertificationsSection />
      <ShippingSection />
      <ContactSection />
    </main>
  )
}

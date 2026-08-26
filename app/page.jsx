import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import SkillsSection from '@/components/sections/SkillsSection'
import GallerySection from '@/components/sections/GallerySection'
import CertificationsSection from '@/components/sections/CertificationsSection'
import ShippingSection from '@/components/sections/ShippingSection'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <GallerySection />
      <CertificationsSection />
      <ShippingSection />
    </main>
  )
}

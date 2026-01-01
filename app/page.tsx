import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ValuesSection } from "@/components/values-section"
import { StorySection } from "@/components/story-section"
import { CollectionPreview } from "@/components/collection-preview"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <StorySection />
      <ValuesSection />
      <CollectionPreview />
      <Footer />
    </main>
  )
}

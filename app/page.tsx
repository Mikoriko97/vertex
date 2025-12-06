import { Sidebar } from "@/components/sidebar"
import { HeroSection } from "@/components/hero-section"
import { StatsBar } from "@/components/stats-bar"
import { FeaturesGrid } from "@/components/features-grid"
import { TechStack } from "@/components/tech-stack"
import { TokenDistribution } from "@/components/token-distribution"
import { Timeline } from "@/components/timeline"
import { TeamSection } from "@/components/team-section"
import { BackersSection } from "@/components/backers-section"
import { FooterSection } from "@/components/footer-section"

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      <main className="flex-1 lg:ml-64">
        <HeroSection />
        <StatsBar />
        <FeaturesGrid />
        <TechStack />
        <TokenDistribution />
        <Timeline />
        <TeamSection />
        <BackersSection />
        <FooterSection />
      </main>
    </div>
  )
}

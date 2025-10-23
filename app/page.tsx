import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CTAFormSection } from "@/components/cta-form-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { BasicRulesSection } from "@/components/basic-rules-section"
import { BenefitsSection } from "@/components/benefits-section"
import { CreatorBenefitsSection } from "@/components/creator-benefits-section"
import { AboutSection } from "@/components/about-section"
import { CTASection } from "@/components/cta-section"
import { FAQSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"
import { Toaster } from "@/components/ui/toaster"

export default function Page() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <CTAFormSection />
      <HowItWorksSection />
      <BasicRulesSection />
      <BenefitsSection />
      <CreatorBenefitsSection />
      <AboutSection />
      <CTASection />
      <FAQSection />
      <Footer />
      <Toaster />
    </main>
  )
}

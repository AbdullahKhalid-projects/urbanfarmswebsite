import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export const metadata = {
  title: "Our Projects | Urban Landscapes",
  description: "Explore our portfolio of landscaping projects across Karachi including residential gardens, commercial landscapes, and rooftop gardens.",
}

const projects = [
  {
    title: "DHA Phase 6 Villa Garden",
    category: "Residential",
    description: "A complete garden transformation featuring native plants, water features, and an automated irrigation system.",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=2070",
    features: ["500 sqm area", "Drip irrigation", "Native plants"],
  },
  {
    title: "Clifton Corporate Campus",
    category: "Commercial",
    description: "Sustainable landscape design for a corporate headquarters with drought-resistant plants and rainwater harvesting.",
    image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?q=80&w=2070",
    features: ["2000 sqm area", "Rainwater harvesting", "LED landscape lighting"],
  },
  {
    title: "Gulshan Rooftop Retreat",
    category: "Rooftop Garden",
    description: "Transformed a bare rooftop into a lush garden retreat with seating areas and a kitchen garden.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=2070",
    features: ["300 sqm rooftop", "Kitchen garden", "Pergola seating"],
  },
  {
    title: "Bahria Town Farmhouse",
    category: "Residential",
    description: "Extensive landscaping for a farmhouse including lawns, flower beds, and a children's play area.",
    image: "https://images.unsplash.com/photo-1598902108854-10e335adac99?q=80&w=2070",
    features: ["1500 sqm area", "Children's area", "Fruit orchard"],
  },
  {
    title: "Zamzama Restaurant Garden",
    category: "Commercial",
    description: "Outdoor dining space with ambient lighting, vertical gardens, and a water feature.",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=2070",
    features: ["Vertical garden", "Water feature", "Ambient lighting"],
  },
  {
    title: "PECHS Apartment Complex",
    category: "Multi-Residential",
    description: "Common area landscaping for a residential complex with walkways, seating, and low-maintenance plants.",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070",
    features: ["Common areas", "Low maintenance", "Smart irrigation"],
  },
]

const categories = ["All", "Residential", "Commercial", "Rooftop Garden", "Multi-Residential"]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-16 lg:pt-20">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-sm font-medium text-primary tracking-wider uppercase">Our Portfolio</span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-2 mb-6 text-balance">
                Projects That Speak for Themselves
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                Explore our portfolio of completed landscaping projects across Karachi. Each project reflects our commitment to quality, sustainability, and client satisfaction.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 lg:px-8">
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    category === "All"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Projects Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <Card key={project.title} className="group overflow-hidden">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-block px-3 py-1 bg-background/90 backdrop-blur-sm rounded-full text-xs font-medium text-foreground">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-2">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.features.map((feature) => (
                        <span
                          key={feature}
                          className="inline-block px-2 py-1 bg-muted rounded text-xs text-muted-foreground"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-primary">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-primary-foreground mb-4 text-balance">
              Want Your Project Featured Here?
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8 text-pretty">
              Let&apos;s create something amazing together. Contact us to discuss your landscaping project and get a free quote.
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">
                Start Your Project
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}

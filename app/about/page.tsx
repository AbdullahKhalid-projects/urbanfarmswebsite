import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Award, Users, Leaf, Target } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export const metadata = {
  title: "About Us | Urban Landscapes",
  description: "Learn about Urban Landscapes - Karachi's premier landscaping company with over 15 years of experience creating beautiful outdoor spaces.",
}

const values = [
  {
    icon: Leaf,
    title: "Sustainability",
    description: "We prioritize eco-friendly practices and water-efficient solutions in every project.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Our commitment to quality ensures every garden we create exceeds expectations.",
  },
  {
    icon: Users,
    title: "Client Focus",
    description: "We listen to your vision and collaborate closely to bring it to life.",
  },
  {
    icon: Target,
    title: "Innovation",
    description: "We stay updated with the latest landscaping trends and technologies.",
  },
]

const team = [
  {
    name: "Ahmed Khan",
    role: "Founder & Lead Designer",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400",
  },
  {
    name: "Sara Ahmed",
    role: "Project Manager",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400",
  },
  {
    name: "Bilal Hassan",
    role: "Irrigation Specialist",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-16 lg:pt-20">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-sm font-medium text-primary tracking-wider uppercase">About Us</span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-2 mb-6 text-balance">
                Creating Green Spaces Since 2010
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                Urban Landscapes was founded with a simple mission: to transform Karachi&apos;s urban spaces into thriving green oases. Over the past 15 years, we&apos;ve grown from a small team of passionate gardeners to one of the city&apos;s most trusted landscaping companies.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative order-2 lg:order-1">
                <div className="aspect-[4/3] relative rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=2070"
                    alt="Our team at work"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <span className="text-sm font-medium text-primary tracking-wider uppercase">Our Story</span>
                <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mt-2 mb-6 text-balance">
                  From Passion to Purpose
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p className="text-pretty">
                    Our journey began when our founder, Ahmed Khan, returned from studying horticulture abroad and noticed the lack of professional landscaping services in Karachi that truly understood the local climate and conditions.
                  </p>
                  <p className="text-pretty">
                    Starting with small residential projects, we quickly built a reputation for quality work and innovative water-saving solutions. Today, we serve homeowners, builders, and commercial clients across Karachi.
                  </p>
                  <p className="text-pretty">
                    What sets us apart is our deep understanding of Karachi&apos;s unique challenges - from the hot, humid climate to water scarcity. We&apos;ve developed expertise in creating beautiful gardens that thrive with minimal water usage.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 lg:py-24 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-sm font-medium text-primary tracking-wider uppercase">Our Values</span>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mt-2 mb-4 text-balance">
                What Drives Us
              </h2>
              <p className="text-muted-foreground text-pretty">
                Our core values guide every decision we make and every project we undertake.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <Card key={value.title} className="text-center">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <value.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg text-foreground mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-sm font-medium text-primary tracking-wider uppercase">Our Team</span>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mt-2 mb-4 text-balance">
                Meet the Experts
              </h2>
              <p className="text-muted-foreground text-pretty">
                Our talented team brings together diverse expertise in horticulture, design, and project management.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {team.map((member) => (
                <div key={member.name} className="text-center">
                  <div className="aspect-square relative rounded-2xl overflow-hidden mb-4">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-primary">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-primary-foreground mb-4 text-balance">
              Let&apos;s Create Something Beautiful
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8 text-pretty">
              Ready to transform your outdoor space? Get in touch with our team to discuss your project.
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">
                Contact Us Today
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

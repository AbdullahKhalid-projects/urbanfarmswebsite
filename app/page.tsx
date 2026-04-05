import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Droplets, TreePine, Building2, Wrench, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

const services = [
  {
    icon: TreePine,
    title: "Landscape Design",
    description: "Custom garden designs tailored to Karachi's climate and your lifestyle.",
    href: "/services#design",
  },
  {
    icon: Droplets,
    title: "Irrigation Systems",
    description: "Water-efficient drip and sprinkler systems that save up to 60% water.",
    href: "/services#irrigation",
  },
  {
    icon: Building2,
    title: "Rooftop Gardens",
    description: "Transform unused rooftops into lush green retreats.",
    href: "/services#rooftop",
  },
  {
    icon: Wrench,
    title: "Garden Maintenance",
    description: "Professional care to keep your garden thriving year-round.",
    href: "/maintenance",
  },
]

const stats = [
  { value: "500+", label: "Projects Completed" },
  { value: "15+", label: "Years Experience" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "60%", label: "Water Savings" },
]

const features = [
  "Climate-adapted plant selection",
  "Water-efficient irrigation systems",
  "Sustainable landscaping practices",
  "Expert local knowledge",
  "End-to-end project management",
  "Post-installation maintenance",
]

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-16 lg:pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=2070"
              alt="Beautiful landscaped garden"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
          </div>
          
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="max-w-2xl">
              <span className="inline-block text-sm font-medium text-primary mb-4 tracking-wider uppercase">
                Premium Landscaping in Karachi
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 text-balance">
                Transform Your Outdoor Space Into Paradise
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 text-pretty">
                From elegant gardens to water-efficient irrigation systems, we create sustainable outdoor spaces that thrive in Karachi&apos;s unique climate.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/contact">
                    Get Free Consultation
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/projects">View Our Work</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-primary">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-serif text-3xl lg:text-4xl font-bold text-primary-foreground mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-primary-foreground/80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-sm font-medium text-primary tracking-wider uppercase">Our Services</span>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mt-2 mb-4 text-balance">
                Comprehensive Landscaping Solutions
              </h2>
              <p className="text-muted-foreground text-pretty">
                We offer end-to-end landscaping services designed for Karachi&apos;s climate and your unique needs.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service) => (
                <Card key={service.title} className="group hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg text-foreground mb-2">{service.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                    <Link
                      href={service.href}
                      className="text-sm font-medium text-primary hover:text-primary/80 inline-flex items-center gap-1"
                    >
                      Learn more
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* About Preview Section */}
        <section className="py-16 lg:py-24 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="aspect-[4/3] relative rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1558904541-efa843a96f01?q=80&w=2070"
                    alt="Garden landscaping work"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary rounded-2xl -z-10" />
              </div>

              <div>
                <span className="text-sm font-medium text-primary tracking-wider uppercase">Why Choose Us</span>
                <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mt-2 mb-6 text-balance">
                  Karachi&apos;s Trusted Landscaping Experts
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
                  With over 15 years of experience in Karachi&apos;s unique climate, we understand the challenges and opportunities of creating beautiful outdoor spaces in Pakistan. Our team combines local expertise with international design standards.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-3 mb-8">
                  {features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button asChild>
                  <Link href="/about">
                    Learn More About Us
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-primary">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-primary-foreground mb-4 text-balance">
              Ready to Transform Your Space?
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8 text-pretty">
              Get a free consultation and quote for your landscaping project. We&apos;ll help you create the outdoor space of your dreams.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contact">
                  Request Free Quote
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}

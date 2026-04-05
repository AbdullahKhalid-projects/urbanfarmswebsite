import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Scissors, Droplets, Bug, Leaf, Sun, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export const metadata = {
  title: "Garden Maintenance | Urban Landscapes",
  description: "Professional garden maintenance services in Karachi. Keep your garden thriving with our regular care packages.",
}

const services = [
  {
    icon: Scissors,
    title: "Lawn Care",
    description: "Regular mowing, edging, and fertilization to keep your lawn lush and green.",
  },
  {
    icon: Leaf,
    title: "Plant Care",
    description: "Pruning, trimming, and care for trees, shrubs, and flowering plants.",
  },
  {
    icon: Droplets,
    title: "Irrigation Management",
    description: "System checks, adjustments, and repairs to ensure efficient watering.",
  },
  {
    icon: Bug,
    title: "Pest Control",
    description: "Eco-friendly pest and disease management for healthy plants.",
  },
  {
    icon: Sun,
    title: "Seasonal Care",
    description: "Seasonal planting, mulching, and preparation for weather changes.",
  },
  {
    icon: Calendar,
    title: "Scheduled Visits",
    description: "Regular maintenance visits tailored to your garden's needs.",
  },
]

const packages = [
  {
    name: "Basic",
    price: "15,000",
    frequency: "month",
    description: "Perfect for small gardens",
    features: [
      "2 visits per month",
      "Lawn mowing and edging",
      "Basic plant care",
      "Weed removal",
      "Irrigation check",
    ],
    highlighted: false,
  },
  {
    name: "Standard",
    price: "25,000",
    frequency: "month",
    description: "Ideal for medium-sized gardens",
    features: [
      "4 visits per month",
      "Complete lawn care",
      "Plant pruning and care",
      "Pest monitoring",
      "Irrigation management",
      "Fertilizer application",
    ],
    highlighted: true,
  },
  {
    name: "Premium",
    price: "40,000",
    frequency: "month",
    description: "For large or complex gardens",
    features: [
      "Weekly visits",
      "Comprehensive lawn care",
      "Full plant maintenance",
      "Pest and disease control",
      "Complete irrigation management",
      "Seasonal planting",
      "24/7 support",
    ],
    highlighted: false,
  },
]

export default function MaintenancePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-16 lg:pt-20">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-sm font-medium text-primary tracking-wider uppercase">Garden Maintenance</span>
                <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-2 mb-6 text-balance">
                  Keep Your Garden Thriving Year-Round
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8 text-pretty">
                  A beautiful garden requires regular care. Our professional maintenance services ensure your outdoor space stays healthy and stunning throughout the year.
                </p>
                <Button size="lg" asChild>
                  <Link href="/contact">
                    Get a Maintenance Quote
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
              <div className="relative">
                <div className="aspect-[4/3] relative rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=2070"
                    alt="Garden maintenance"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-sm font-medium text-primary tracking-wider uppercase">What We Offer</span>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mt-2 mb-4 text-balance">
                Comprehensive Maintenance Services
              </h2>
              <p className="text-muted-foreground text-pretty">
                Our maintenance packages cover all aspects of garden care, customized to your needs.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <Card key={service.title}>
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg text-foreground mb-2">{service.title}</h3>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-16 lg:py-24 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-sm font-medium text-primary tracking-wider uppercase">Pricing</span>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mt-2 mb-4 text-balance">
                Maintenance Packages
              </h2>
              <p className="text-muted-foreground text-pretty">
                Choose a package that fits your garden size and needs. All prices are in PKR.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {packages.map((pkg) => (
                <Card
                  key={pkg.name}
                  className={`relative ${pkg.highlighted ? "border-primary shadow-lg" : ""}`}
                >
                  {pkg.highlighted && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="font-serif text-xl">{pkg.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{pkg.description}</p>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="mb-6">
                      <span className="text-4xl font-bold text-foreground">Rs. {pkg.price}</span>
                      <span className="text-muted-foreground">/{pkg.frequency}</span>
                    </div>
                    <ul className="space-y-3 mb-6 text-left">
                      {pkg.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                          <span className="text-sm text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      className="w-full"
                      variant={pkg.highlighted ? "default" : "outline"}
                      asChild
                    >
                      <Link href="/contact">Choose {pkg.name}</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <p className="text-center text-sm text-muted-foreground mt-8">
              Prices may vary based on garden size and location. Contact us for a custom quote.
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-primary">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-primary-foreground mb-4 text-balance">
              Ready to Give Your Garden the Care It Deserves?
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8 text-pretty">
              Contact us today for a free garden assessment and customized maintenance quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contact">
                  Get Free Assessment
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

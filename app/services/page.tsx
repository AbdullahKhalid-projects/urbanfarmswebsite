import Image from "next/image"
import Link from "next/link"
import { ArrowRight, TreePine, Droplets, Building2, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export const metadata = {
  title: "Our Services | Urban Landscapes",
  description: "Explore our comprehensive landscaping services including landscape design, irrigation systems, and rooftop gardens in Karachi.",
}

const services = [
  {
    id: "design",
    icon: TreePine,
    title: "Landscape Design",
    subtitle: "Custom Gardens for Every Space",
    description: "Our landscape design service transforms your outdoor space into a personalized paradise. We consider your lifestyle, preferences, and the unique characteristics of Karachi's climate to create gardens that are both beautiful and sustainable.",
    image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?q=80&w=2070",
    features: [
      "Custom 3D design visualization",
      "Climate-adapted plant selection",
      "Hardscape and softscape integration",
      "Lighting design",
      "Water feature installation",
      "Outdoor living spaces",
    ],
    process: [
      "Initial consultation and site assessment",
      "Design concept development",
      "Detailed planning and material selection",
      "Professional installation",
      "Final walkthrough and handover",
    ],
  },
  {
    id: "irrigation",
    icon: Droplets,
    title: "Irrigation Systems",
    subtitle: "Smart Water Management",
    description: "Our water-efficient irrigation systems are designed specifically for Karachi's water challenges. Using modern drip and sprinkler technology, we help you maintain lush gardens while reducing water consumption by up to 60%.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=2070",
    features: [
      "Drip irrigation systems",
      "Automated sprinkler systems",
      "Smart controllers with weather sensors",
      "Water recycling solutions",
      "Leak detection systems",
      "System monitoring and maintenance",
    ],
    process: [
      "Water audit and needs assessment",
      "System design and component selection",
      "Professional installation",
      "Programming and calibration",
      "Training and ongoing support",
    ],
  },
  {
    id: "rooftop",
    icon: Building2,
    title: "Rooftop Gardens",
    subtitle: "Urban Green Retreats",
    description: "Transform your unused rooftop into a stunning green oasis. Our rooftop garden solutions include proper waterproofing, lightweight growing media, and plants that thrive in Karachi's rooftop conditions.",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=2070",
    features: [
      "Structural assessment and waterproofing",
      "Lightweight soil and container systems",
      "Wind-resistant planting designs",
      "Integrated irrigation systems",
      "Outdoor furniture and shading",
      "Kitchen gardens and herb planters",
    ],
    process: [
      "Structural feasibility study",
      "Waterproofing and drainage installation",
      "Design and material selection",
      "Installation of growing systems",
      "Planting and finishing touches",
    ],
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-16 lg:pt-20">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-sm font-medium text-primary tracking-wider uppercase">Our Services</span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-2 mb-6 text-balance">
                Comprehensive Landscaping Solutions
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                From initial design to ongoing maintenance, we offer complete landscaping services tailored to Karachi&apos;s unique climate and your specific needs.
              </p>
            </div>
          </div>
        </section>

        {/* Services Detail Sections */}
        {services.map((service, index) => (
          <section
            key={service.id}
            id={service.id}
            className={`py-16 lg:py-24 ${index % 2 === 1 ? "bg-muted/50" : "bg-background"}`}
          >
            <div className="container mx-auto px-4 lg:px-8">
              <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-primary tracking-wider uppercase">{service.subtitle}</span>
                  </div>
                  
                  <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-6 text-balance">
                    {service.title}
                  </h2>
                  
                  <p className="text-muted-foreground leading-relaxed mb-8 text-pretty">
                    {service.description}
                  </p>

                  <div className="mb-8">
                    <h3 className="font-semibold text-foreground mb-4">What We Offer</h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                          <span className="text-sm text-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-8">
                    <h3 className="font-semibold text-foreground mb-4">Our Process</h3>
                    <ol className="space-y-2">
                      {service.process.map((step, stepIndex) => (
                        <li key={step} className="flex items-start gap-3">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-medium flex items-center justify-center">
                            {stepIndex + 1}
                          </span>
                          <span className="text-sm text-muted-foreground pt-0.5">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <Button asChild>
                    <Link href="/contact">
                      Get a Quote for {service.title}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="aspect-[4/3] relative rounded-2xl overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-primary">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-primary-foreground mb-4 text-balance">
              Not Sure Which Service You Need?
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8 text-pretty">
              Contact us for a free consultation. Our experts will assess your space and recommend the best solutions for your needs and budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contact">
                  Schedule Free Consultation
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <Link href="/projects">View Our Portfolio</Link>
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

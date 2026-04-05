import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { ContactForm } from "@/components/contact-form"

export const metadata = {
  title: "Contact Us | Urban Landscapes",
  description: "Get in touch with Urban Landscapes for a free consultation. We're ready to help transform your outdoor space.",
}

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    value: "+92 300 123 4567",
    href: "tel:+923001234567",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+92 300 123 4567",
    href: "https://wa.me/923001234567",
  },
  {
    icon: Mail,
    title: "Email",
    value: "info@urbanlandscapes.pk",
    href: "mailto:info@urbanlandscapes.pk",
  },
  {
    icon: MapPin,
    title: "Office",
    value: "DHA Phase 6, Karachi, Pakistan",
    href: "https://maps.google.com/?q=DHA+Phase+6+Karachi",
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: "Mon - Sat: 9AM - 6PM",
    href: null,
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-16 lg:pt-20">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-sm font-medium text-primary tracking-wider uppercase">Contact Us</span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-2 mb-6 text-balance">
                Let&apos;s Create Something Beautiful Together
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                Ready to transform your outdoor space? Get in touch with us for a free consultation and quote. We&apos;re here to help bring your landscaping vision to life.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Send Us a Message</h2>
                <p className="text-muted-foreground mb-8">
                  Fill out the form below and we&apos;ll get back to you within 24 hours.
                </p>
                <ContactForm />
              </div>

              {/* Contact Info */}
              <div>
                <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Get in Touch</h2>
                <p className="text-muted-foreground mb-8">
                  Prefer to reach out directly? Here are all the ways you can contact us.
                </p>

                <div className="space-y-4 mb-8">
                  {contactInfo.map((item) => (
                    <Card key={item.title}>
                      <CardContent className="p-4">
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="flex items-center gap-4 hover:text-primary transition-colors"
                          >
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                              <item.icon className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">{item.title}</p>
                              <p className="font-medium text-foreground">{item.value}</p>
                            </div>
                          </a>
                        ) : (
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                              <item.icon className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">{item.title}</p>
                              <p className="font-medium text-foreground">{item.value}</p>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* WhatsApp CTA */}
                <Card className="bg-[#25D366]/10 border-[#25D366]/20">
                  <CardContent className="p-6 text-center">
                    <h3 className="font-semibold text-foreground mb-2">Prefer WhatsApp?</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Chat with us directly for faster response times.
                    </p>
                    <a
                      href="https://wa.me/923001234567?text=Hi,%20I'm%20interested%20in%20your%20landscaping%20services."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#20BD5A] transition-colors"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Chat on WhatsApp
                    </a>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-16 lg:py-24 bg-muted/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Visit Our Office</h2>
              <p className="text-muted-foreground">
                Located in DHA Phase 6, Karachi. Feel free to stop by during working hours.
              </p>
            </div>
            <div className="aspect-[2/1] bg-muted rounded-2xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14482.027789380053!2d67.0541!3d24.8007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e06d63b9c1d%3A0x9c0e6e8a12ae14d6!2sDHA%20Phase%206%2C%20Karachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1699000000000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Urban Landscapes Office Location"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}

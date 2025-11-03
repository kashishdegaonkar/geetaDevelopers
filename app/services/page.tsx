import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Briefcase, Wrench } from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      icon: Building2,
      title: "Residential Construction",
      desc: "Apartments, villas, and bungalows with practical amenities and thoughtful layouts designed for modern living.",
      features: ["1 & 2 BHK apartments", "Luxury villas", "Gated communities", "Modern amenities"],
    },
    {
      icon: Briefcase,
      title: "Commercial Development",
      desc: "Business-ready commercial spaces in well-connected locations with excellent infrastructure.",
      features: ["Office spaces", "Retail outlets", "Business parks", "Prime locations"],
    },
    {
      icon: Wrench,
      title: "Custom Solutions",
      desc: "Tailored development and project management for unique requirements and specialized needs.",
      features: ["Custom designs", "Project management", "Consultation", "Quality assurance"],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-beige-50">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-3">Our Services</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive construction and development solutions tailored to your needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-3 mb-12">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Card
                key={service.title}
                className="border-2 border-blue-200 shadow-lg hover:shadow-xl transition-shadow"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-blue-900">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-700">{service.desc}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="text-sm text-gray-600 flex gap-2">
                        <span className="text-blue-600 font-bold">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Additional Info */}
        <Card className="border-2 border-amber-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-t-lg">
            <CardTitle>Why Partner With Us</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="font-semibold text-blue-900 mb-2">Expertise</h3>
                <p className="text-gray-700">
                  Decades of combined experience in construction, project management, and real estate development.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-blue-900 mb-2">Quality</h3>
                <p className="text-gray-700">
                  Commitment to using premium materials and modern construction techniques for lasting value.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-blue-900 mb-2">Transparency</h3>
                <p className="text-gray-700">
                  Clear communication and honest dealings throughout the entire project lifecycle.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-blue-900 mb-2">Reliability</h3>
                <p className="text-gray-700">
                  Proven track record of on-time delivery and customer satisfaction across all projects.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

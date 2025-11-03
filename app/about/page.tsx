import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

export default function AboutPage() {
  const achievements = [
    "Construction excellence with modern techniques",
    "Transparent processes and reliable delivery",
    "Focus on practical amenities and connectivity",
    "Customer-centric approach to development",
    "Sustainable and eco-friendly practices",
    "Timely project completion record",
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-beige-50">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-3">About Geeta Developers</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A Pune-based construction and development firm committed to quality, innovation, and timely delivery
          </p>
        </div>

        {/* Main Content */}
        <div className="grid gap-12 md:grid-cols-2 mb-12">
          {/* Text Content */}
          <div className="space-y-6">
            <Card className="border-2 border-blue-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
                <CardTitle>Our Story</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Geeta Developers is a Pune-based construction and development firm committed to quality, innovation,
                  and timely delivery across residential and commercial projects.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Our leadership brings hands-on construction expertise and a sharp focus on customer satisfaction,
                  ensuring every development enhances community living.
                </p>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="border-2 border-amber-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-t-lg">
                <CardTitle>Why Choose Us</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {achievements.map((achievement, idx) => (
                    <li key={idx} className="flex gap-3 items-start">
                      <CheckCircle2 className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Image */}
          <Card className="border-2 border-blue-200 overflow-hidden shadow-lg h-fit">
            <CardContent className="relative aspect-[4/3] overflow-hidden rounded-lg pt-0">
              <Image src="/construction-site-panoramic.jpg" alt="Construction site" fill className="object-cover" />
            </CardContent>
          </Card>
        </div>

        {/* Leadership */}
        <Card className="border-2 border-red-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-t-lg">
            <CardTitle>Leadership</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="text-lg font-bold text-blue-900 mb-2">Mr. Rohit Agarwal</h3>
                <p className="text-gray-700">
                  Visionary founder with extensive experience in construction and real estate development. Leads the
                  company's strategic direction and project execution.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-900 mb-2">Mr. Santosh Yadav</h3>
                <p className="text-gray-700">
                  Co-founder with deep expertise in construction management and quality assurance. Ensures every project
                  meets the highest standards.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

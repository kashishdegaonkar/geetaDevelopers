import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { projects } from "@/data/projects"
import { ProjectCard } from "@/components/project-card"
import { Building2, Lightbulb, Award } from "lucide-react"

export default function HomePage() {
  const featured = projects.slice(0, 3)

  return (
    <div className="space-y-0">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:py-24 md:grid-cols-2">
          <div>
            <h1 className="text-balance text-4xl md:text-5xl font-bold leading-tight mb-4">
              Building with Trust, Innovation, and Quality
            </h1>
            <p className="text-lg text-blue-100 mb-6">
              Geeta Developers is a Pune-based construction and development company delivering residential and
              commercial projects with excellence and integrity.
            </p>
            <div className="flex gap-3 flex-wrap">
              <Button asChild className="bg-white text-blue-600 hover:bg-blue-50 font-semibold">
                <Link href="/projects">View Projects</Link>
              </Button>
              <Button asChild variant="outline" className="border-white text-white hover:bg-blue-700 bg-transparent">
                <Link href="/contact">Enquire Now</Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-2xl">
              <Image src="/modern-construction-building-facade.jpg" alt="Modern construction" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="border-2 border-blue-200 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3 mb-2">
                  <Building2 className="h-8 w-8 text-blue-600" />
                  <CardTitle className="text-blue-900">Founders</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 font-medium">Mr. Rohit Agarwal & Mr. Santosh Yada</p>
                <p className="text-sm text-gray-600 mt-2">Visionary leaders with decades of construction expertise</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-amber-200 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3 mb-2">
                  <Lightbulb className="h-8 w-8 text-amber-600" />
                  <CardTitle className="text-amber-900">Mission</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 font-medium">Deliver timely, quality-driven developments</p>
                <p className="text-sm text-gray-600 mt-2">
                  Elevating community living through innovation and excellence
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-red-200 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3 mb-2">
                  <Award className="h-8 w-8 text-red-600" />
                  <CardTitle className="text-red-900">Values</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 font-medium">Innovation • Integrity • Excellence</p>
                <p className="text-sm text-gray-600 mt-2">Core principles guiding every project we undertake</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="bg-gradient-to-br from-blue-50 to-beige-50 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-3">Featured Projects</h2>
            <p className="text-lg text-gray-600">Explore our latest residential and commercial developments</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link href="/projects">View All Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Find Your Dream Home?</h2>
          <p className="text-lg text-blue-100 mb-8">
            Get in touch with our team today to learn more about our projects and available properties.
          </p>
          <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold">
            <Link href="/contact">Contact Us Today</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

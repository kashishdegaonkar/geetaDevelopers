import { notFound } from "next/navigation"
import { projects } from "@/data/projects"
import { Gallery } from "@/components/gallery"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ContactForm } from "@/components/contact-form"

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug)
  if (!project) return notFound()

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{project.name}</h1>
          <p className="text-foreground/70">{project.location}</p>
        </div>
        <Badge
          className={
            project.status === "Ongoing" ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"
          }
        >
          {project.status}
        </Badge>
      </div>

      {project.description && <p className="mb-6 max-w-3xl text-foreground/80">{project.description}</p>}

      <div className="mb-8">
        <Gallery images={project.gallery || [project.coverImage || "/abstract-project-blueprint.png"]} />
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <div className="grid gap-6 md:grid-cols-2">
            {project.amenities?.length ? (
              <div>
                <h3 className="mb-2 text-lg font-semibold">Amenities</h3>
                <ul className="list-disc space-y-1 pl-5 text-sm">
                  {project.amenities.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {project.landmarks?.length ? (
              <div>
                <h3 className="mb-2 text-lg font-semibold">Nearby Landmarks</h3>
                <ul className="list-disc space-y-1 pl-5 text-sm">
                  {project.landmarks.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          {project.floorPlans?.length ? (
            <div className="mt-6">
              <h3 className="mb-2 text-lg font-semibold">Floor Plans</h3>
              <ul className="grid gap-2 md:grid-cols-2">
                {project.floorPlans.map((f, i) => (
                  <li key={i} className="rounded-md border p-3">
                    <div className="font-medium">{f.label}</div>
                    {f.area ? <div className="text-sm text-foreground/70">{f.area}</div> : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <aside className="rounded-md border p-4">
          <h3 className="mb-2 text-lg font-semibold">Enquire about {project.name}</h3>
          <ContactForm projectName={project.name} />
          {project.brochureUrl ? (
            <Button variant="link" asChild className="mt-2 p-0">
              <a href={project.brochureUrl} target="_blank" rel="noopener noreferrer">
                Download Brochure
              </a>
            </Button>
          ) : null}
        </aside>
      </div>
    </div>
  )
}

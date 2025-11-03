import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { Project } from "@/data/projects"

export function ProjectCard({ project }: { project: Project }) {
  const statusVariant =
    project.status === "Ongoing" ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"

  return (
    <Link href={`/projects/${project.slug}`} className="group">
      <Card className="overflow-hidden transition-shadow hover:shadow-md">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={project.coverImage || `/placeholder.svg?height=600&width=800&query=project cover image`}
            alt={project.name}
            fill
            className="object-cover transition-transform group-hover:scale-[1.03]"
          />
        </div>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold">{project.name}</h3>
            <Badge className={cn("rounded-sm", statusVariant)}>{project.status}</Badge>
          </div>
          <p className="text-sm text-foreground/70">{project.location}</p>
        </CardHeader>
        <CardContent className="pt-0">
          <p className="line-clamp-2 text-sm text-foreground/80">{project.summary}</p>
        </CardContent>
      </Card>
    </Link>
  )
}

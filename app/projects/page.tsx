"use client"

import { useMemo, useState } from "react"
import { projects as all } from "@/data/projects"
import { ProjectsFilter } from "@/components/projects-filter"
import { ProjectCard } from "@/components/project-card"
import type { Project } from "@/data/projects"

export default function ProjectsPage() {
  const [filtered, setFiltered] = useState<Project[]>(all)

  const countLabel = useMemo(() => {
    const n = filtered.length
    return n === 1 ? "1 project" : `${n} projects`
  }, [filtered])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-beige-50">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-3">Our Projects</h1>
          <p className="text-lg text-gray-600">Explore our residential and commercial developments across Pune</p>
        </div>

        {/* Filter Section */}
        <div className="mb-10 bg-white p-6 rounded-lg border-2 border-blue-200 shadow-lg">
          <h2 className="text-lg font-semibold text-blue-900 mb-4">Filter Projects</h2>
          <ProjectsFilter projects={all} onFiltered={setFiltered} />
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm font-medium text-gray-600">
            Showing <span className="text-blue-600 font-bold">{countLabel}</span>
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.length > 0 ? (
            filtered.map((p) => <ProjectCard key={p.slug} project={p} />)
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 text-lg">No projects match your filters. Try adjusting your selection.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

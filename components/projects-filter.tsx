"use client"

import { useMemo, useState } from "react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Project } from "@/data/projects"

type Props = {
  projects: Project[]
  onFiltered: (items: Project[]) => void
}

export function ProjectsFilter({ projects, onFiltered }: Props) {
  const [category, setCategory] = useState<"All" | "Residential" | "Commercial">("All")
  const [status, setStatus] = useState<"All" | "Ongoing" | "Upcoming">("All")
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter((p) => {
      const catOk = category === "All" || p.category === category
      const stOk = status === "All" || p.status === status
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        (p.summary || "").toLowerCase().includes(q)
      return catOk && stOk && qOk
    })
  }, [projects, category, status, query])

  // call back to parent
  useMemo(() => onFiltered(filtered), [filtered, onFiltered])

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <Select value={category} onValueChange={(v) => setCategory(v as any)}>
        <SelectTrigger aria-label="Filter by category">
          <SelectValue placeholder="Category" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="All">All Categories</SelectItem>
          <SelectItem value="Residential">Residential</SelectItem>
          <SelectItem value="Commercial">Commercial</SelectItem>
        </SelectContent>
      </Select>

      <Select value={status} onValueChange={(v) => setStatus(v as any)}>
        <SelectTrigger aria-label="Filter by status">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="All">All Statuses</SelectItem>
          <SelectItem value="Ongoing">Ongoing</SelectItem>
          <SelectItem value="Upcoming">Upcoming</SelectItem>
        </SelectContent>
      </Select>

      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name or location"
        aria-label="Search projects"
      />
    </div>
  )
}

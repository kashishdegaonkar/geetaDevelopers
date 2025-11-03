"use client"

import type React from "react"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ContactForm({ projectName }: { projectName?: string }) {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [projectInterest, setProjectInterest] = useState(projectName || "No specific project")

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          subject: formData.get("subject"),
          message: formData.get("message"),
          project_interest: projectInterest || null,
        }),
      })

      if (!res.ok) throw new Error("Failed to submit")

      e.currentTarget.reset()
      setProjectInterest(projectName || "No specific project")
      toast({
        title: "Thank you!",
        description: "Your enquiry has been received. We will get back to you shortly.",
      })
    } catch (e) {
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="grid gap-4" onSubmit={onSubmit}>
      <div className="grid gap-3 sm:grid-cols-2">
        <Input required name="name" placeholder="Your name" className="border-blue-200 focus:border-blue-500" />
        <Input
          required
          type="email"
          name="email"
          placeholder="Email address"
          className="border-blue-200 focus:border-blue-500"
        />
      </div>

      <Input required name="phone" placeholder="Phone number" className="border-blue-200 focus:border-blue-500" />

      <Input required name="subject" placeholder="Subject" className="border-blue-200 focus:border-blue-500" />

      <Select value={projectInterest} onValueChange={setProjectInterest}>
        <SelectTrigger className="border-blue-200 focus:border-blue-500">
          <SelectValue placeholder="Select a project (optional)" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="No specific project">No specific project</SelectItem>
          <SelectItem value="Golden Palms">Golden Palms</SelectItem>
          <SelectItem value="Wild Berrie">Wild Berrie</SelectItem>
          <SelectItem value="Velneshwar">Velneshwar</SelectItem>
          <SelectItem value="Bhukum Township">Bhukum Township</SelectItem>
          <SelectItem value="Hivare">Hivare</SelectItem>
          <SelectItem value="Shikrapur">Shikrapur</SelectItem>
          <SelectItem value="Vadgaon Maval">Vadgaon Maval</SelectItem>
          <SelectItem value="Rhythm at Kharadi">Rhythm at Kharadi</SelectItem>
        </SelectContent>
      </Select>

      <Textarea
        required
        name="message"
        placeholder="How can we help you?"
        rows={4}
        className="border-blue-200 focus:border-blue-500"
      />

      <Button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700 text-white font-medium">
        {loading ? "Sending…" : "Send Enquiry"}
      </Button>
    </form>
  )
}

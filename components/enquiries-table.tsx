"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { format } from "date-fns"

interface Enquiry {
  id: string
  name: string
  email: string
  phone: string
  subject: string
  message: string
  project_interest?: string
  created_at: string
}

export function EnquiriesTable({ enquiries }: { enquiries: Enquiry[] }) {
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null)

  return (
    <>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-blue-50 hover:bg-blue-50">
              <TableHead className="text-blue-900 font-semibold">Name</TableHead>
              <TableHead className="text-blue-900 font-semibold">Email</TableHead>
              <TableHead className="text-blue-900 font-semibold">Phone</TableHead>
              <TableHead className="text-blue-900 font-semibold">Subject</TableHead>
              <TableHead className="text-blue-900 font-semibold">Project</TableHead>
              <TableHead className="text-blue-900 font-semibold">Date</TableHead>
              <TableHead className="text-blue-900 font-semibold">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {enquiries.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                  No enquiries yet
                </TableCell>
              </TableRow>
            ) : (
              enquiries.map((enquiry) => (
                <TableRow key={enquiry.id} className="hover:bg-blue-50 border-b border-blue-100">
                  <TableCell className="font-medium text-blue-900">{enquiry.name}</TableCell>
                  <TableCell className="text-gray-600">{enquiry.email}</TableCell>
                  <TableCell className="text-gray-600">{enquiry.phone}</TableCell>
                  <TableCell className="text-gray-600">{enquiry.subject}</TableCell>
                  <TableCell>
                    {enquiry.project_interest ? (
                      <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">{enquiry.project_interest}</Badge>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </TableCell>
                  <TableCell className="text-gray-600 text-sm">
                    {format(new Date(enquiry.created_at), "MMM dd, yyyy")}
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedEnquiry(enquiry)}
                      className="border-blue-200 text-blue-600 hover:bg-blue-50"
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Detail Dialog */}
      <Dialog open={!!selectedEnquiry} onOpenChange={() => setSelectedEnquiry(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-blue-900">Enquiry Details</DialogTitle>
            <DialogDescription>
              Submitted on {selectedEnquiry && format(new Date(selectedEnquiry.created_at), "PPP p")}
            </DialogDescription>
          </DialogHeader>
          {selectedEnquiry && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Name</p>
                  <p className="text-lg text-blue-900">{selectedEnquiry.name}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Email</p>
                  <p className="text-lg text-blue-900">{selectedEnquiry.email}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Phone</p>
                  <p className="text-lg text-blue-900">{selectedEnquiry.phone}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Subject</p>
                  <p className="text-lg text-blue-900">{selectedEnquiry.subject}</p>
                </div>
              </div>
              {selectedEnquiry.project_interest && (
                <div>
                  <p className="text-sm font-medium text-gray-600">Project Interest</p>
                  <p className="text-lg text-blue-900">{selectedEnquiry.project_interest}</p>
                </div>
              )}
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">Message</p>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-lg whitespace-pre-wrap">{selectedEnquiry.message}</p>
              </div>
              <div className="flex gap-3 pt-4">
                <Button
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                  onClick={() => (window.location.href = `mailto:${selectedEnquiry.email}`)}
                >
                  Reply via Email
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-blue-200 text-blue-600 hover:bg-blue-50 bg-transparent"
                  onClick={() => (window.location.href = `tel:${selectedEnquiry.phone}`)}
                >
                  Call
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}

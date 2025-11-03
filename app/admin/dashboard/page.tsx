import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { EnquiriesTable } from "@/components/enquiries-table"
import { LogoutButton } from "@/components/logout-button"

export default async function AdminDashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()
  if (userError || !user) {
    redirect("/admin/login")
  }

  // Fetch enquiries using service role (via API route)
  const response = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/enquiries?order=created_at.desc`, {
    headers: {
      apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      Authorization: `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`,
    },
  }).catch(() => null)

  let enquiries = []
  if (response?.ok) {
    enquiries = await response.json()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-beige-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-blue-900 mb-2">Admin Dashboard</h1>
            <p className="text-gray-600">Manage all customer enquiries</p>
          </div>
          <div className="flex gap-3">
            <Link href="/">
              <Button variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50 bg-transparent">
                Back to Site
              </Button>
            </Link>
            <LogoutButton />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Total Enquiries</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">{enquiries.length}</div>
            </CardContent>
          </Card>
          <Card className="border-beige-200 bg-gradient-to-br from-beige-50 to-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">This Month</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-amber-700">
                {
                  enquiries.filter((e: any) => {
                    const date = new Date(e.created_at)
                    const now = new Date()
                    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
                  }).length
                }
              </div>
            </CardContent>
          </Card>
          <Card className="border-red-200 bg-gradient-to-br from-red-50 to-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Pending Response</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600">{enquiries.length}</div>
            </CardContent>
          </Card>
        </div>

        {/* Enquiries Table */}
        <Card className="border-2 border-blue-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
            <CardTitle>All Enquiries</CardTitle>
            <CardDescription className="text-blue-100">View and manage customer enquiries</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <EnquiriesTable enquiries={enquiries} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

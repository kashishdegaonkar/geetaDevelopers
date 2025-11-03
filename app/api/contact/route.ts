import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  const { name, email, phone, message, projectName } = body || {}
  if (!name || !email || !message) {
    return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 })
  }

  // For now, just log. Later we can integrate email (Resend) or store (Supabase).
  console.log("[Contact] enquiry", { name, email, phone, message, projectName })

  return NextResponse.json({ ok: true })
}

import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, string> | null;
  if (!body) {
    return NextResponse.json({ message: "Invalid form submission." }, { status: 400 });
  }

  const required = ["name", "email", "reason", "message"];
  const missing = required.filter((field) => !String(body[field] || "").trim());
  if (missing.length) {
    return NextResponse.json({ message: "Please complete the required fields." }, { status: 400 });
  }

  if (!process.env.CONTACT_EMAIL_SERVICE) {
    return NextResponse.json(
      { message: `The contact form backend is not configured yet. Please email Eyob directly at ${siteConfig.email}.` },
      { status: 503 }
    );
  }

  return NextResponse.json({ message: "Thank you. Your message has been received." });
}

import { NextResponse } from "next/server";

export const runtime = "nodejs";

interface EnquiryPayload {
  name?: string;
  email?: string;
  phone?: string;
  eventType?: string;
  eventDate?: string;
  sessions?: string;
  packageId?: string;
  message?: string;
}

export async function POST(request: Request) {
  let body: EnquiryPayload;
  try {
    body = (await request.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body." },
      { status: 400 },
    );
  }

  const accessKey = process.env.WEB3FORMS_KEY;
  if (!accessKey) {
    return NextResponse.json(
      { success: false, message: "Form is not configured. Please contact us directly." },
      { status: 500 },
    );
  }

  const required = ["name", "email", "phone", "eventType"] as const;
  for (const field of required) {
    if (!body[field as keyof EnquiryPayload]?.trim()) {
      return NextResponse.json(
        { success: false, message: `Missing field: ${field}` },
        { status: 400 },
      );
    }
  }

  const formData = new FormData();
  formData.append("access_key", accessKey);
  formData.append("subject", `New booking enquiry from ${body.name ?? "Website"}`);
  formData.append("from_name", "SV Studios Website");
  formData.append("name", body.name ?? "");
  formData.append("email", body.email ?? "");
  formData.append("phone", body.phone ?? "");
  formData.append("event_type", body.eventType ?? "");
  if (body.eventDate) formData.append("event_date", body.eventDate);
  formData.append("number_of_sessions", body.sessions ?? "2");
  if (body.packageId) formData.append("package_of_interest", body.packageId);
  if (body.message) formData.append("message", body.message);
  formData.append("botcheck", "");

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });
    const data = (await response.json()) as { success?: boolean; message?: string };

    if (data.success) {
      return NextResponse.json({ success: true });
    }
    return NextResponse.json(
      {
        success: false,
        message: data.message ?? "Submission failed. Please try again.",
      },
      { status: 502 },
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Network error. Please try again." },
      { status: 502 },
    );
  }
}
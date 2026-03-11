import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY); // paste real key here

export async function POST(req: Request) {
  try {
    const { name, email, phone, caseType, message } = await req.json();

    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "technologyviraje@gmail.com",
      replyTo: email,
      subject: `New Consultation — ${caseType || "General"}`,
      html: `
        <h2>New Consultation Request</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone || "Not provided"}</p>
        <p><b>Case Type:</b> ${caseType || "Not specified"}</p>
        <p><b>Message:</b><br/>${message || "No message"}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Resend error:", err);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
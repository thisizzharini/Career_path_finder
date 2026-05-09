import nodemailer from "nodemailer"
import { supabase } from "@/lib/supabase"

export async function POST(req: Request) {

  try {

    // GET FORM DATA
    const formData = await req.formData()

    const to = formData.get("to") as string
    const from = formData.get("from") as string
    const name = formData.get("name") as string
    const message = formData.get("message") as string
    const session = formData.get("session") as string

    // GET RESUME
    const resume = formData.get("resume") as File | null

    // ATTACHMENTS
    const attachments: any[] = []

    let resumeName = ""

    // HANDLE RESUME
    if (resume) {

      resumeName = resume.name

      const bytes = await resume.arrayBuffer()

      attachments.push({
        filename: resume.name,
        content: Buffer.from(bytes),
      })
    }

    // CHECK SMTP KEY
    if (!process.env.BREVO_SMTP_KEY) {

      return Response.json({
        success: false,
        error: "SMTP key missing",
      })
    }

    // EMAIL TRANSPORT
    const transporter = nodemailer.createTransport({

      host: "smtp-relay.brevo.com",

      port: 587,

      secure: false,

      auth: {
        user: "a9ddd5001@smtp-brevo.com",
        pass: process.env.BREVO_SMTP_KEY,
      },
    })

    // SEND EMAIL
    await transporter.sendMail({

      from: `"CareerPath" <nithyaharini2625@gmail.com>`,

      to,

      replyTo: from,

      subject: `Mentorship Request (${session})`,

      html: `
        <div style="font-family:Arial;padding:20px">

          <h2>New Mentor Request 🚀</h2>

          <p>
            <strong>Name:</strong> ${name}
          </p>

          <p>
            <strong>Email:</strong> ${from}
          </p>

          <p>
            <strong>Session Type:</strong> ${session}
          </p>

          <p>
            <strong>Message:</strong>
          </p>

          <div style="
            padding:14px;
            background:#f4f4f4;
            border-radius:12px;
            margin-top:10px;
          ">
            ${message}
          </div>

          <br />

          <p>
            📄 Resume attached with this email.
          </p>

        </div>
      `,

      attachments,
    })

    // SAVE TO DATABASE
    const { error } = await supabase
      .from("mentor_requests")
      .insert([
        {
          user_name: name,
          user_email: from,

          mentor_name: to.split("@")[0],
          mentor_email: to,

          session_type: session,

          message: message,

          resume_name: resumeName,
        },
      ])

    // DATABASE ERROR
    if (error) {

      console.log("SUPABASE ERROR:", error)

      return Response.json({
        success: false,
        error: error.message,
      })
    }

    // SUCCESS
    return Response.json({
      success: true,
    })

  } catch (error: any) {

    console.error("MAIL ERROR:", error)

    return Response.json({
      success: false,
      error: error.message,
    })
  }
}
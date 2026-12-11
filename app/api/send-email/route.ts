import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { renderContactEmail } from "@/utils/contactEmail";

export const runtime = "nodejs";

const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.email().max(254),
  message: z.string().trim().min(1).max(5000),
  // Honeypot : champ invisible pour les humains, rempli par les bots
  website: z.string().optional(),
});

// Créé à la première requête (et réutilisé ensuite) plutôt qu'à l'import du module
type Transporter = ReturnType<typeof nodemailer.createTransport>;
let transporter: Transporter | null = null;

function getTransporter(user: string, pass: string) {
  transporter ??= nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });
  return transporter;
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
  const nativeForm =
    contentType === "application/x-www-form-urlencoded" ||
    contentType === "multipart/form-data";

  function failure(message: string, status: number) {
    return nativeForm
      ? new Response(message, { status })
      : NextResponse.json({ message }, { status });
  }

  function success() {
    return nativeForm
      ? new Response(null, { status: 303, headers: { Location: "/contact/sent" } })
      : NextResponse.json({ message: "Email sent successfully" });
  }

  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASSWORD;

  if (!user || !pass) {
    console.error("send-email: EMAIL_USER / EMAIL_PASSWORD are not configured");
    return failure("Service unavailable", 503);
  }

  let body: unknown;
  try {
    body = nativeForm
      ? Object.fromEntries(await request.formData())
      : await request.json();
  } catch {
    return failure(nativeForm ? "Invalid form data" : "Invalid JSON body", 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return failure("Invalid form data", 400);
  }

  const { website, ...payload } = parsed.data;

  // Bot détecté : on répond "OK" sans rien envoyer
  if (website) {
    return success();
  }

  try {
    const { subject, text, html } = renderContactEmail(payload);

    await getTransporter(user, pass).sendMail({
      from: user,
      to: user,
      replyTo: payload.email,
      subject,
      text,
      html,
    });

    return success();
  } catch (error) {
    // Le détail reste dans les logs serveur, jamais dans la réponse
    console.error("send-email: failed to send", error);
    return failure("Failed to send email", 500);
  }
}

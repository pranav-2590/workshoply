import nodemailer from "nodemailer";
import { workshop, formattedPrice } from "@/lib/workshop";

export async function sendConfirmationEmail(to: string, attendeeName: string) {
  const subject = `You're registered for ${workshop.title}`;
  const text = `Hi ${attendeeName},\n\nYour registration is confirmed.\n\n${workshop.title}\n${workshop.date} · ${workshop.time}\n${workshop.location}\nTicket: ${formattedPrice}\n\nWe'll see you there!`;
  if (!process.env.SMTP_HOST) { console.info("Confirmation email (SMTP not configured):", { to, subject, text }); return; }
  const transporter = nodemailer.createTransport({ host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 587), secure: Number(process.env.SMTP_PORT) === 465, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD } });
  await transporter.sendMail({ from: process.env.EMAIL_FROM, to, subject, text });
}

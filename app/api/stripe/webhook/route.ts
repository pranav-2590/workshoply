import { NextResponse } from "next/server";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { sendConfirmationEmail } from "@/lib/email";

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) return NextResponse.json({ error: "Missing webhook signature." }, { status: 400 });
  let event: Stripe.Event;
  try { event = stripe.webhooks.constructEvent(await request.text(), signature, process.env.STRIPE_WEBHOOK_SECRET); }
  catch { return NextResponse.json({ error: "Invalid webhook signature." }, { status: 400 }); }
  if (event.type === "checkout.session.completed") {
    const checkout = event.data.object as Stripe.Checkout.Session;
    const registrationId = checkout.metadata?.registrationId;
    if (registrationId) {
      const paymentIntentId =
        typeof checkout.payment_intent === "string"
          ? checkout.payment_intent
          : checkout.payment_intent?.id ?? null;

      try {
        const registration = await prisma.registration.update({
          where: { id: registrationId },
          data: {
            status: "PAID",
            ...(paymentIntentId ? { stripePaymentIntentId: paymentIntentId } : {}),
          },
          include: { user: true },
        });

        if (!registration.confirmationSentAt && registration.user.email) {
          try {
            await sendConfirmationEmail(registration.user.email, registration.attendeeName);
            await prisma.registration.update({
              where: { id: registration.id },
              data: { confirmationSentAt: new Date() },
            });
          } catch (emailError) {
            console.error("Failed to send confirmation email:", emailError);
          }
        }
      } catch (dbError) {
        console.error("Failed to update registration for webhook:", dbError);
        return NextResponse.json({ error: "Database update failed." }, { status: 500 });
      }
    }
  }
  return NextResponse.json({ received: true });
}

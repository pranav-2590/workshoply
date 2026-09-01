import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { workshop } from "@/lib/workshop";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id || !session.user.email) return NextResponse.json({ error: "Sign in to register." }, { status: 401 });

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    const attendeeName = (body as { attendeeName?: unknown })?.attendeeName;
    if (typeof attendeeName !== "string" || attendeeName.trim().length < 2) {
      return NextResponse.json({ error: "Please provide your full name." }, { status: 400 });
    }

    const registration = await prisma.registration.create({
      data: { userId: session.user.id, workshopSlug: workshop.slug, attendeeName: attendeeName.trim() },
    });
    const origin = process.env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin;
    const checkout = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: session.user.email,
      line_items: [{ price_data: { currency: workshop.currency, product_data: { name: workshop.title, description: workshop.description }, unit_amount: workshop.price * 100 }, quantity: 1 }],
      metadata: { registrationId: registration.id },
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/register?cancelled=1`,
    });
    await prisma.registration.update({ where: { id: registration.id }, data: { stripeCheckoutSessionId: checkout.id } });
    return NextResponse.json({ url: checkout.url });
  } catch (error) {
    console.error("Checkout creation failed:", error);
    return NextResponse.json({ error: "Failed to initiate checkout session." }, { status: 500 });
  }
}

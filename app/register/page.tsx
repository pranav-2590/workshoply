import Link from "next/link";
import { auth } from "@/auth";
import { AuthButtons } from "@/components/auth-buttons";
import { RegisterForm } from "@/components/register-form";
import { formattedPrice, workshop } from "@/lib/workshop";

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ cancelled?: string }> }) {
  const session = await auth(); const params = await searchParams;
  return <main className="checkout-page"><nav><Link className="brand" href="/">workshoply<span>.</span></Link><AuthButtons signedIn={!!session?.user} /></nav><div className="checkout-grid"><section><p className="eyebrow">YOUR PLACE IN THE ROOM</p><h1>Let’s get you registered.</h1>{params.cancelled && <p className="warning">Your payment was cancelled. Nothing was charged.</p>}<RegisterForm signedIn={!!session?.user} initialName={session?.user?.name} />{!session?.user && <div className="login-options"><AuthButtons signedIn={false} /></div>}</section><aside className="ticket"><p>WORKSHOP TICKET</p><h2>{workshop.title}</h2><hr /><div><span>{workshop.date}</span><span>{workshop.time}</span><span>{workshop.location}</span></div><strong>{formattedPrice}</strong></aside></div></main>;
}

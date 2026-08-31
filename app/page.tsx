import Link from "next/link";
import { auth } from "@/auth";
import { AuthButtons } from "@/components/auth-buttons";
import { formattedPrice, workshop } from "@/lib/workshop";

export default async function Home() {
  const session = await auth();
  return <main><nav><Link className="brand" href="/">workshoply<span>.</span></Link><AuthButtons signedIn={!!session?.user} /></nav><section className="hero"><p className="eyebrow">LIVE ONLINE WORKSHOP · OCTOBER 18</p><h1>Build web apps people <em>love</em> to use.</h1><p className="lede">Spend a day learning the product-minded techniques that make full-stack apps feel fast, focused, and genuinely useful.</p><div className="hero-actions"><Link className="button primary" href="/register">Reserve your seat <span>→</span></Link><span className="price">{formattedPrice} <small>incl. all materials</small></span></div></section><section className="facts"><article><b>01</b><h2>Hands-on</h2><p>Build alongside us with practical exercises and feedback.</p></article><article><b>02</b><h2>Small group</h2><p>Limited seats mean space for questions that matter.</p></article><article><b>03</b><h2>Keep learning</h2><p>Leave with recordings, templates, and a clear next step.</p></article></section><section className="details"><div><p className="eyebrow">THE DETAILS</p><h2>{workshop.title}</h2><p>{workshop.description}</p></div><dl><div><dt>When</dt><dd>{workshop.date}<br />{workshop.time}</dd></div><div><dt>Where</dt><dd>{workshop.location}</dd></div><div><dt>Your ticket</dt><dd>{formattedPrice}</dd></div></dl></section><footer>Made for curious builders. <Link href="/register">Get your ticket →</Link></footer></main>;
}

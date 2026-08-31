import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Workshoply · Building Better Web Apps", description: "Register for a practical web development workshop." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

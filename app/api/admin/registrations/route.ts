import { NextResponse } from "next/server";
import { Role } from "@prisma/client";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (session?.user?.role !== Role.ADMIN) return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  const registrations = await prisma.registration.findMany({ where: { status: "PAID" }, include: { user: { select: { name: true, email: true } } }, orderBy: { createdAt: "desc" } });
  return NextResponse.json(registrations);
}

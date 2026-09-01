import { redirect } from "next/navigation";
import { Role } from "@/types/roles";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export default async function AdminPage() {
  const session = await auth();
  if (session?.user?.role !== Role.ADMIN) redirect("/");
  const registrations = await prisma.registration.findMany({
    where: { status: "PAID" },
    include: { user: true },
    orderBy: { createdAt: "desc" },
  });
  return (
    <main className="admin">
      <h1>Paid registrations</h1>
      <p>
        {registrations.length} confirmed attendee{registrations.length === 1 ? "" : "s"}
      </p>
      <table>
        <thead>
          <tr>
            <th>Attendee</th>
            <th>Email</th>
            <th>Registered</th>
            <th>Confirmation</th>
          </tr>
        </thead>
        <tbody>
          {registrations.map((r) => (
            <tr key={r.id}>
              <td>{r.attendeeName}</td>
              <td>{r.user.email}</td>
              <td>{r.createdAt.toLocaleDateString()}</td>
              <td>{r.confirmationSentAt ? "Sent" : "Pending"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

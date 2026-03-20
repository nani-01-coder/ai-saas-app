import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { Navbar } from "@/components/navbar";
import { DashboardClient } from "@/components/dashboard-client";

export default async function DashboardPage() {
  const session = await auth();
  const userId = (session?.user as unknown as { id?: string } | undefined)?.id;
  if (!userId) redirect("/login");

  const history = await prisma.prompt.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: 25,
  });

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
          Generate content and your history is saved.
        </p>
        <div className="mt-6">
          <DashboardClient
            initial={history.map((h) => ({
              ...h,
              createdAt: h.createdAt.toISOString(),
            }))}
          />
        </div>
      </main>
    </>
  );
}

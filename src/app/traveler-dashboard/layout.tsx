import TravelerSidebar from "@/components/dashboard/TravelerSidebar";

export default function TravelerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen bg-slate-100">
      <TravelerSidebar />

      <section className="flex-1">
        {children}
      </section>
    </main>
  );
}
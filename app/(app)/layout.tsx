import { TopNav } from "@/components/app/TopNav";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <TopNav />
      <main className="flex-1">{children}</main>
    </div>
  );
}

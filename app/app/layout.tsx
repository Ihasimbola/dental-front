import Sidebar from "../_components/layout/sidebar/Sidebar";
import TopBar from "../_components/layout/topbar/TopBar";

export default function AppLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="ml-[205px]">
      <Sidebar />
      <div className="px-4 pt-3">
        <TopBar />
        <div className="mt-4 p-4">{children}</div>
      </div>
    </main>
  );
}

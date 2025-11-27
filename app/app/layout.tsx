import Sidebar from "../_components/layout/sidebar/Sidebar";
import TopBar from "../_components/layout/topbar/TopBar";

export default function AppLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="lg:ml-[205px]">
      <Sidebar />
      <div className="px-2 lg:pl-5 pr-2 mt-2">
        <TopBar />
        <div className="mt-4 bg-white rounded-2xl shadow-md lg:h-[calc(100vh-94px)] h-[calc(100vh-157px)] overflow-y-scroll">
          {children}
        </div>
      </div>
    </main>
  );
}

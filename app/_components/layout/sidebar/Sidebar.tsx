import {
  CalendarDaysIcon,
  Layers,
  LayoutDashboard,
  LogOut,
  User,
} from "lucide-react";
import React, { JSX } from "react";
import AppText from "../../display/AppText";
import AppLogo from "../../icons/AppLogo";
import Link from "next/link";

const sidebarData = [
  {
    label: "Dashboard",
    icon: <LayoutDashboard />,
  },
  {
    label: "Rendez-vous",
    icon: <CalendarDaysIcon />,
  },
  {
    label: "Patients",
    icon: <User />,
  },
  {
    label: "Stocks",
    icon: <Layers />,
  },
];

function Sidebar() {
  return (
    <nav className="bg-white flex flex-col justify-between h-screen w-[205px] p-4 fixed top-0 left-0 rounded-tr-xl rounded-br-xl shadow-md">
      <div>
        <Link href="/app" className="flex items-center gap-4">
          <AppLogo />
          <AppText as="h1" size="2xl" weight="bold">
            Dental App
          </AppText>
        </Link>

        <ul className="flex flex-col gap-8 mt-12 pl-2">
          {sidebarData.map((item, idx) => (
            <SidebarItem key={idx} icon={item.icon} label={item.label} />
          ))}
        </ul>
      </div>

      <Link href="#" className="flex items-center gap-4 pl-2">
        <LogOut />
        <AppText weight="bold">Déconnexion</AppText>
      </Link>
    </nav>
  );
}

function SidebarItem({ icon, label }: { icon: JSX.Element; label: string }) {
  return (
    <li className="flex gap-2 items-center">
      {icon}
      <Link href="#">
        <AppText weight="semibold">{label}</AppText>
      </Link>
    </li>
  );
}

export default Sidebar;

"use client";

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
import { usePathname } from "next/navigation";

const sidebarData = [
  {
    label: "Dashboard",
    icon: <LayoutDashboard />,
    link: "/app/dashboard",
  },
  {
    label: "Rendez-vous",
    icon: <CalendarDaysIcon />,
    link: "/app/rendez-vous",
  },
  {
    label: "Patients",
    icon: <User />,
    link: "/app/patients",
  },
  {
    label: "Stocks",
    icon: <Layers />,
    link: "/app/stocks",
  },
];

function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="bg-white flex flex-col justify-between h-screen w-[205px] p-4 fixed top-0 left-0 rounded-xl m-2 shadow-md">
      <div>
        <Link href="/app" className="flex items-center gap-4">
          <AppLogo />
          <AppText as="h1" size="2xl" weight="bold">
            Dental App
          </AppText>
        </Link>

        <ul className="flex flex-col gap-4 mt-12 pl-2">
          {sidebarData.map((item, idx) => (
            <SidebarItem
              key={idx}
              icon={item.icon}
              label={item.label}
              link={item.link}
              pathname={pathname}
            />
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

function SidebarItem({
  icon,
  label,
  link,
  pathname,
}: (typeof sidebarData)[0] & { pathname: string }) {
  return (
    <li
      className={`flex gap-3 items-center transition-all duration-200 p-3 rounded ${
        pathname.includes(link) ? "text-primary bg-slate-100/60" : ""
      }`}
    >
      {icon}
      <Link href={link}>
        <AppText
          weight="semibold"
          color={pathname.includes(link) ? "primary" : "black"}
        >
          {label}
        </AppText>
      </Link>
    </li>
  );
}

export default Sidebar;

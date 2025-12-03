"use client";

import {
  CalendarDaysIcon,
  Layers,
  LayoutDashboard,
  LogOut,
  TextAlignJustify,
  User,
  X,
} from "lucide-react";
import { JSX, useState } from "react";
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
  const [isOpen, setIsOpen] = useState(true);

  return (
    <nav
      className={`
        bg-white lg:flex lg:flex-col lg:justify-between lg:h-screen lg:w-[205px] p-4 lg:fixed top-0  lg:left-0 lg:rounded-xl lg:m-2 lg:shadow-md
        relative z-20
      `}
    >
      {/* MOBILE NAV */}
      <div className="lg:hidden flex justify-between items-center">
        <Link href="/app" className="flex items-center gap-4">
          <AppLogo />
          <AppText as="h1" size="2xl" weight="bold">
            Dental App
          </AppText>
        </Link>

        <div className={`w-fit`} onClick={() => setIsOpen(true)}>
          <TextAlignJustify />
        </div>
      </div>

      <div
        className={`
          fixed top-0 left-0 w-screen h-screen lg:h-fit bg-white lg:w-fit lg:block lg:static
          lg:translate-x-0 transition-transform duration-300 ease-out
          ${isOpen ? "translate-x-0" : "translate-x-full"}
          `}
      >
        <Link
          href="#"
          className="flex items-center justify-between gap-4 pt-4 px-4 lg:pt-0 lg:px-0"
        >
          <div className="flex gap-4">
            <AppLogo />
            <AppText as="h1" size="2xl" weight="bold">
              Dental App
            </AppText>
          </div>
          <div
            onClick={(e) => {
              setIsOpen(false);
            }}
            className="lg:hidden"
          >
            <X />
          </div>
        </Link>

        <ul className="flex flex-col gap-4 mt-12 pl-2">
          {sidebarData.map((item, idx) => (
            <SidebarItem
              key={idx}
              icon={item.icon}
              label={item.label}
              link={item.link}
              pathname={pathname}
              setIsOpen={setIsOpen}
            />
          ))}
        </ul>

        {/* LOGOUT RESPONSIVE */}
        <Link href="#" className="lg:hidden flex items-center gap-4 pl-5 mt-5">
          <LogOut />
          <AppText weight="bold">Déconnexion</AppText>
        </Link>
      </div>

      <Link href="#" className="hidden lg:flex items-center gap-4 pl-2">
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
  setIsOpen,
}: (typeof sidebarData)[0] & {
  pathname: string;
  setIsOpen: (value: boolean) => void;
}) {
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
          onClick={() => setIsOpen(false)}
        >
          {label}
        </AppText>
      </Link>
    </li>
  );
}

export default Sidebar;

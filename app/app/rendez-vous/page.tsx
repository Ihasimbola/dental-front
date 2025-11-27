"use client";

import { months, rdvs } from "./data";
import RdvBlocList from "../../_components/pages/rendez-vous/RendezVousBlocList";
import AppText from "@/app/_components/display/AppText";
import { AppButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Check, PlusIcon } from "lucide-react";
import { useState } from "react";
import ContentTitle from "@/app/_components/common/ContentTitle";

export default function Page() {
  const [filterActive, setFilterActive] = useState<
    "bubble" | "byMonth" | "now"
  >("now");

  return (
    <div className="p-4">
      <ContentTitle
        title="Liste de vos Rendez-vous"
        description="Suivre les etats de chaque rendez-vous de vos patients"
      />
      <div className="flex flex-col gap-2 lg:flex-row lg:gap-7 items-baseline mt-4">
        <AppText weight="semibold">Filtrer par:</AppText>
        <AppButton
          variant="outline"
          className={`rounded-[20px] hover:bg-gray1 ${
            filterActive === "now" ? "bg-gray1 text-white" : ""
          }`}
          name="now"
          onClick={() => setFilterActive("now")}
        >
          Aujourd'hui
        </AppButton>
        <div className="flex gap-1 items-center">
          <AppButton
            variant="outline"
            className={`rounded-[20px] hover:bg-gray1 hover:text-white ${
              filterActive === "bubble" ? "bg-gray1 text-white" : ""
            }`}
            name="bubble"
            onClick={() => setFilterActive("bubble")}
          >
            Dans les
          </AppButton>
          <Input placeholder="7" className="w-[45px]" />
          <AppText>Jours</AppText>
          <AppButton className="bg-gray1 hover:bg-black">
            <Check color="white" />
          </AppButton>
        </div>
        <div className="flex gap-2">
          <AppButton
            variant="outline"
            className={`rounded-[20px] hover:bg-gray1 ${
              filterActive === "byMonth" ? "bg-gray1 text-white" : ""
            }`}
            name="byMonth"
            onClick={() => setFilterActive("byMonth")}
          >
            Par mois
          </AppButton>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Mois" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {months.map((month, idx) => (
                  <SelectItem key={month} value={idx.toString()}>
                    {month}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Input placeholder="2025" className="w-[70px]" />
          <AppButton className="bg-gray1 hover:bg-black">
            <Check color="white" />
          </AppButton>
        </div>
      </div>

      <div className="md:text-right mt-4">
        <AppButton variant="default" className="hover:cursor-pointer">
          <PlusIcon />
          Nouveau Rendez-vous
        </AppButton>
      </div>

      {rdvs.map((rdv, idx) => (
        <RdvBlocList data={rdv.data} date={rdv.date} key={`rdv-${idx}`} />
      ))}
    </div>
  );
}

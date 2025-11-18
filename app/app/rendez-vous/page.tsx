import AppText from "@/app/_components/display/AppText";
import RendezVous from "@/app/_components/pages/rendez-vous/Rendez-vous";
import { CalendarDaysIcon } from "lucide-react";
import { rdvs } from "./data";
import { RDVStatusEnum } from "@/app/_components/display/Badge";

export default function Page() {
  return (
    <div className="p-4">
      {rdvs.map((rdv, idx) => (
        <RdvBlocList data={rdv.data} date={rdv.date} key={`rdv-${idx}`} />
      ))}
    </div>
  );
}

function RdvBlocList(props: (typeof rdvs)[0]) {
  const { date, data } = props;

  return (
    <div className="mt-6">
      <div className="flex gap-2 items-center mb-3 sticky top-0 z-10 bg-white/80">
        <CalendarDaysIcon />
        <AppText weight="bold">{date}</AppText>
      </div>
      <div className="flex flex-col gap-4">
        {data.map((rdv, idx) => (
          <RendezVous
            key={`rdv-${idx}`}
            time={rdv.time}
            motif={rdv.motif}
            motifDesc={rdv.motifDesc}
            patient={rdv.patient}
            status={rdv.status as keyof typeof RDVStatusEnum}
          />
        ))}
      </div>
    </div>
  );
}

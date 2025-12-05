import { rdvs } from "@/app/app/rendez-vous/data";
import { CalendarDaysIcon } from "lucide-react";
import AppText from "../../display/AppText";
import RendezVous from "./Rendez-vous";
import { RDVStatusEnum } from "../../display/Badge";

export default function RdvBlocList(props: (typeof rdvs)[0]) {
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
            id={idx.toString()}
            status={rdv.status as keyof typeof RDVStatusEnum}
          />
        ))}
      </div>
    </div>
  );
}

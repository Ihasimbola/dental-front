import React from "react";
import Badge, { RDVStatusEnum } from "../../display/Badge";
import Time from "../../display/Time";
import { User } from "lucide-react";
import AppText from "../../display/AppText";

interface Props {
  time: string;
  patient: {
    firstname: string;
    lastname: string;
  };
  motif: string;
  motifDesc: string;
  status: keyof typeof RDVStatusEnum;
}

function RendezVous(props: Props) {
  const { time, patient, motifDesc, motif, status } = props;

  return (
    <div className="flex flex-wrap gap-y-2 p-4 items-center justify-between rounded-2xl border border-gray4">
      <div className="flex gap-6 items-center">
        <Time time={time} />
        <div className="flex gap-6">
          <div className="w-px h-[70px] bg-gray4"></div>
          <div>
            <div className="flex gap-1 items-end">
              <User color="#1173D4" strokeWidth={0.5} />
              <AppText weight="bold">{patient.firstname}</AppText>
              <AppText weight="bold">{patient.lastname}</AppText>
            </div>
            <div className="mt-2">
              <AppText weight="semibold" color="gray1">
                {motif}
              </AppText>
              <AppText weight="thin" color="gray1">
                {motifDesc}
              </AppText>
            </div>
          </div>
        </div>
      </div>
      <Badge status={status} variant={status} />
    </div>
  );
}

export default RendezVous;

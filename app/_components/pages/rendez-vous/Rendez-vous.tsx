import React from "react";
import Badge, { RDVStatusEnum } from "../../display/Badge";
import Time from "../../display/Time";
import { Trash2, User } from "lucide-react";
import AppText from "../../display/AppText";
import Link from "next/link";

interface Props {
  time: string;
  patient: {
    firstname: string;
    lastname: string;
  };
  motif: string;
  motifDesc: string;
  status: keyof typeof RDVStatusEnum;
  id: string;
}

function RendezVous(props: Props) {
  const { time, patient, motifDesc, motif, status, id } = props;

  return (
    <div className="flex flex-wrap gap-y-2 p-4 items-center justify-between rounded-2xl border border-gray4 relative hover:pr-10 transition-pr duration-200">
      <Link
        href={`/app/rendez-vous/${id}/confirm-delete`}
        className="absolute w-20 top-[22px] right-[-46px]"
      >
        <Trash2 color="var(--color-red)" size="18" />
      </Link>
      <div className="flex gap-6 items-center">
        <Time time={time} />
        <div className="flex gap-6">
          <div className="w-px h-[70px] bg-gray4"></div>
          <div>
            <Link
              href={`rendez-vous/edit/${id}`}
              className="flex gap-1 items-end"
            >
              <User color="#1173D4" strokeWidth={0.5} />
              <AppText weight="bold">{patient.firstname}</AppText>
              <AppText weight="bold">{patient.lastname}</AppText>
            </Link>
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
      <Badge
        status={status}
        variant={status}
        className="self-start relative z-10"
      />
    </div>
  );
}

export default RendezVous;

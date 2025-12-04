import AppText from "@/app/_components/display/AppText";
import { Trash, Trash2 } from "lucide-react";
import Link from "next/link";
import React from "react";

interface Props {
  diagName: string;
  patientId: string;
}

function DiagnosticItem({ diagName, patientId }: Props) {
  return (
    <div className="flex justify-between items-center gap-2 p-2 hover:bg-slate-100 rounded-sm">
      <div className="flex gap-2 items-center">
        <div className="w-2 h-2 bg-black rounded-full"></div>
        <Link href={`${patientId}/edit-diagnostic`}>
          <AppText>{diagName}</AppText>
        </Link>
      </div>
      <Link href={patientId + "/confirm-delete"} className="">
        <Trash2 size="16" color="var(--color-red)" />
      </Link>
    </div>
  );
}

export default DiagnosticItem;

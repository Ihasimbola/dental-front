import AppText from "@/app/_components/display/AppText";
import Link from "next/link";
import React from "react";

interface Props {
  diagName: string;
  patientId: string;
}

function DiagnosticItem({ diagName, patientId }: Props) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-2 h-2 bg-black rounded-full"></div>
      <Link href={`${patientId}/edit-diagnostic`}>
        <AppText>{diagName}</AppText>
      </Link>
    </div>
  );
}

export default DiagnosticItem;

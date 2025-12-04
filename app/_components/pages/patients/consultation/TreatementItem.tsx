import AppText from "@/app/_components/display/AppText";
import Badge from "@/app/_components/display/Badge";
import Link from "next/link";
import React from "react";

interface Props {
  treatementName: string;
  description: string;
  createdAt: Date;
  finishedDate: Date;
  status: "FINISHED" | "PENDING";
  patientId: string;
}

function TreatementItem(props: Props) {
  const {
    createdAt,
    description,
    finishedDate,
    status,
    treatementName,
    patientId,
  } = props;

  return (
    <div className="border flex justify-between border-gray3 rounded-md gap-2 p-3">
      <div className="flex flex-col gap-8 flex-1">
        <Link href={`${patientId}/edit-treatement`}>
          <AppText weight="semibold" size="md">
            {treatementName}
          </AppText>
          <AppText>{description}</AppText>
        </Link>
        <AppText weight="light" className="italic">{`Ajouté le ${new Date(
          createdAt
        ).toLocaleDateString("fr-FR", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}`}</AppText>
      </div>
      <div className="flex flex-col justify-between flex-[0.2] items-end">
        <Badge status={status} variant={status} />
        {status === "FINISHED" && (
          <AppText className="italic text-right" weight="light">
            {`Terminé le ${new Date(finishedDate).toLocaleDateString("fr-FR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}`}
          </AppText>
        )}
      </div>
    </div>
  );
}

export default TreatementItem;

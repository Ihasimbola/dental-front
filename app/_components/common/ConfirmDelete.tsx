"use client";

import AppText from "../display/AppText";
import { AppButton } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

type Props = {};

function ConfirmDelete({}: Props) {
  const router = useRouter();

  return (
    <div className="p-6 rounded-sm bg-slate-100">
      <AppText>Êtes-vous sûr de vouloir supprimer ?</AppText>
      <form className="flex gap-2 mt-2">
        <AppButton
          type="button"
          variant="outline"
          onClick={() => router.back()}
        >
          Annuler
        </AppButton>
        <AppButton type="submit" variant="destructive">
          <Trash2 color="white" size="20" />
          <AppText color="white">Confirmer</AppText>
        </AppButton>
      </form>
    </div>
  );
}

export default ConfirmDelete;

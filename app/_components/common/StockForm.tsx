"use client";

import { Input } from "@/components/ui/input";
import AppText from "../display/AppText";
import { AppButton } from "@/components/ui/button";
import { ArrowLeft, Pen, Plus } from "lucide-react";
import { useRouter } from "next/navigation";

interface Props {
  isEdit?: boolean;
  designation?: string;
  fournisseur?: string;
  quantity?: number;
  price?: number;
}

export default function StockForm(props: Props) {
  const { designation, fournisseur, isEdit, price, quantity } = props;
  const router = useRouter();

  return (
    <form action="" className="p-4 rounded-sm bg-slate-100">
      <div className="p-4 rounded-md bg-white shadow-md mb-6">
        <AppText as="h1" size="xl" weight="bold">
          {isEdit ? `Editer le stock` : "Ajouter un stock"}
        </AppText>
      </div>
      <div className="flex flex-col gap-3 p-4 items-start bg-white shadow-md rounded-md">
        <div className="flex flex-col gap-3 min-w-[450px]">
          <Input
            type="text"
            placeholder="Designation..."
            defaultValue={designation || ""}
          />
          <Input
            type="text"
            placeholder="Fournisseur..."
            defaultValue={fournisseur || ""}
          />
          <Input
            type="number"
            placeholder="Quantité..."
            defaultValue={quantity || 0}
          />
          <Input
            type="number"
            placeholder="Prix..."
            defaultValue={price || 0}
          />
        </div>
        <div className="flex gap-3 mt-4">
          <AppButton
            variant="destructive"
            type="button"
            onClick={() => router.back()}
          >
            <ArrowLeft size="16" color="white" />
            Annuler
          </AppButton>
          <AppButton type="submit">
            {isEdit ? (
              <>
                <Pen color="white" />
                Sauvegarder
              </>
            ) : (
              <>
                <Plus />
                Ajouter
              </>
            )}
          </AppButton>
        </div>
      </div>
    </form>
  );
}

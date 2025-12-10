"use client";

import { Input } from "@/components/ui/input";
import AppText from "../display/AppText";
import { AppButton } from "@/components/ui/button";
import { ArrowLeft, Pen, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Stock } from "../display/StockTable";

interface Props {
  data?: Stock;
}

export default function StockForm(props: Props) {
  const data = props?.data;
  const router = useRouter();

  return (
    <form action="" className="p-4 rounded-sm bg-slate-100">
      <div className="p-4 rounded-md bg-white shadow-md mb-6">
        <AppText as="h1" size="xl" weight="bold">
          {data?.id ? `Editer le stock` : "Ajouter un stock"}
        </AppText>
      </div>
      <div className="flex flex-col gap-3 p-4 items-start bg-white shadow-md rounded-md">
        <div className="flex flex-col gap-3 min-w-[450px]">
          <div>
            <label htmlFor="">
              <AppText weight="semibold">Designation</AppText>
            </label>
            <Input
              type="text"
              placeholder="Designation..."
              defaultValue={data?.designation || ""}
              className="mt-1"
            />
          </div>
          <div>
            <label htmlFor="">
              <AppText weight="semibold">Fournisseur</AppText>
            </label>
            <Input
              type="text"
              placeholder="Fournisseur..."
              defaultValue={data?.fournisseur || ""}
              className="mt-1"
            />
          </div>
          {data?.id && (
            <div>
              <label htmlFor="">
                <AppText weight="semibold">Retirer du stock</AppText>
              </label>
              <Input type="number" placeholder="Quantité..." defaultValue={0} />
            </div>
          )}
          <div>
            <label htmlFor="">
              <AppText weight="semibold">Quantité actuelle</AppText>
            </label>
            <div>
              <Input type="number" defaultValue={data?.price || 0} />
            </div>
          </div>
          {data?.id && (
            <div>
              <label htmlFor="">
                <AppText weight="semibold">Ajouter du stock</AppText>
              </label>
              <Input type="number" defaultValue={0} />
            </div>
          )}
          <div>
            <label htmlFor="">
              <AppText weight="semibold">Prix d' achat</AppText>
            </label>
            <div>
              <Input type="number" defaultValue={data?.price || 0} />
            </div>
          </div>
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
            {data?.id ? (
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

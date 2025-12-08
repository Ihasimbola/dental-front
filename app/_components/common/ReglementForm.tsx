"use client";

import AppText from "../display/AppText";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AppButton } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Pen, Plus } from "lucide-react";

interface Props {
  patientId: string;
  motif?: string;
  amount?: number;
  reference?: string;
  status?: "PAID" | "UNPAID";
  payementDate?: Date;
}

function ReglementForm(props: Props) {
  const { patientId, payementDate, reference, status, amount, motif } = props;
  const router = useRouter();

  return (
    <form className="p-4 rounded-sm bg-slate-100">
      <div className="p-4 rounded-md bg-white shadow-md mb-6">
        <AppText as="h1" size="xl" weight="bold">
          {status === "PAID" ? "Editer le paiement" : "Ajouter un paiement"}
        </AppText>
      </div>
      <div className="flex flex-col gap-3 p-4 items-start bg-white shadow-md rounded-md">
        <div className="hidden">
          <Input type="text" name="patientId" defaultValue={patientId || ""} />
        </div>
        <Input
          type="text"
          placeholder={motif || "Motif..."}
          defaultValue={motif || ""}
          className="min-w-[350px]"
        />
        <div className="mt-3 w-full">
          <Input
            type="number"
            placeholder={amount ? "" : "Montant..."}
            defaultValue={amount || 0}
            className="min-w-[350px]"
          />
        </div>
        <div className="mt-3 w-full">
          <Input
            type="text"
            placeholder={reference || "Reference..."}
            defaultValue={reference || ""}
            className="min-w-[350px]"
          />
        </div>
        {
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Changer le status" />
            </SelectTrigger>
            <SelectGroup>
              <SelectContent>
                <SelectItem value="PAID">Payé</SelectItem>
                <SelectItem value="UNPAID">Non payé </SelectItem>
              </SelectContent>
            </SelectGroup>
          </Select>
        }
        <div className="flex gap-2">
          <AppButton
            variant="outline"
            onClick={() => router.back()}
            type="button"
          >
            Annuler
          </AppButton>
          <AppButton>
            {payementDate ? (
              <Pen color="white" size="20" />
            ) : (
              <Plus color="white" size="20" />
            )}
            <AppText color="white">
              {payementDate ? "Sauvegarder" : "Ajouter"}
            </AppText>
          </AppButton>
        </div>
      </div>
    </form>
  );
}

export default ReglementForm;

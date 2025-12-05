"use client";

import AppText from "../../display/AppText";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AppButton } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Pen, Plus } from "lucide-react";

interface Props {
  title: string;
  name?: string;
  description?: string;
  patientName?: string;
  designation?: string;
  designationPlaceholder: string;
  isEditTreatement?: boolean;
}

function ModalForm(props: Props) {
  const {
    title,
    description,
    patientName,
    designationPlaceholder,
    designation,
    isEditTreatement,
  } = props;
  const router = useRouter();

  return (
    <form className="p-4 rounded-sm bg-slate-100">
      <div className="p-4 rounded-md bg-white shadow-md mb-6">
        <AppText as="h1" size="xl" weight="bold">
          {title}
        </AppText>
      </div>
      <div className="flex flex-col gap-3 p-4 items-start bg-white shadow-md rounded-md">
        <div className="flex gap-2 items-center">
          <AppText size="md">Pour</AppText>
          <Input
            type="text"
            placeholder="Nom du patient"
            defaultValue={patientName || ""}
            disabled
          />
        </div>
        <Input
          type="text"
          placeholder={designationPlaceholder}
          defaultValue={designation || ""}
          className="min-w-[350px]"
        />
        <div className="mt-3 w-full">
          <label htmlFor="desc">
            <AppText weight="semibold" size="lg">
              Ajouter une description ou note
            </AppText>
          </label>
          <Textarea
            id="desc"
            placeholder="Note descriptive"
            defaultValue={description || ""}
            className="min-h-[100px] w-full mt-2"
          />
        </div>
        {isEditTreatement && (
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Changer le status" />
            </SelectTrigger>
            <SelectGroup>
              <SelectContent>
                <SelectItem value="FINISHED">Termine</SelectItem>
                <SelectItem value="PENDING">En Attente</SelectItem>
              </SelectContent>
            </SelectGroup>
          </Select>
        )}
        <div className="flex gap-2">
          <AppButton
            variant="outline"
            onClick={() => router.back()}
            type="button"
          >
            Annuler
          </AppButton>
          <AppButton>
            {designation ? (
              <Pen color="white" size="20" />
            ) : (
              <Plus color="white" size="20" />
            )}
            <AppText color="white">
              {designation ? "Sauvegarder" : "Ajouter"}
            </AppText>
          </AppButton>
        </div>
      </div>
    </form>
  );
}

export default ModalForm;

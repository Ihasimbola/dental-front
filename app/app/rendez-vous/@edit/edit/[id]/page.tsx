import ContentContainer from "@/app/_components/common/ContentContainer";
import ContentTitle from "@/app/_components/common/ContentTitle";
import AppText from "@/app/_components/display/AppText";
import Modal from "@/app/_components/display/Modal";
import { AppButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Pen, Plus } from "lucide-react";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <Modal>
      <form className="p-4 bg-slate-100">
        <div className="p-4 rounded-md bg-white shadow-md mb-6">
          <AppText as="h1" size="xl" weight="bold">
            Editer le rendez-vous
          </AppText>
        </div>
        <div className="p-4 bg-white rounded-md shadow-md">
          <div className="flex items-center gap-2">
            <AppText size="md" weight="semibold">
              Patient
            </AppText>
            <Input
              type="text"
              defaultValue="Ihasina Rasolofondraibe"
              name="patient"
              className="w-fit"
              disabled
            />
          </div>

          <div className="flex flex-col gap-4 mt-3">
            <div className="flex flex-col gap-2 lg:flex-row">
              <div>
                <label htmlFor="date">
                  <AppText size="sm" weight="semibold">
                    Date du rendez-vous
                  </AppText>
                </label>
                <Input
                  type="date"
                  name="date"
                  id="date"
                  defaultValue={new Date(Date.now()).toISOString()}
                  className="min-w-[198px]"
                />
              </div>
              <div>
                <label htmlFor="time">
                  <AppText size="sm" weight="semibold">
                    Horaire du rendez-vous
                  </AppText>
                </label>
                <Input
                  type="time"
                  name="time"
                  id="time"
                  defaultValue="15:30"
                  className="min-w-[198px]"
                />
              </div>
            </div>
            <Input
              type="text"
              name="motif"
              placeholder="Motif du rendez-vous..."
              defaultValue="Rendez-vous de suivi"
            />
            <Textarea
              name="note"
              placeholder="Note descriptive pour votre rendez-vous."
              defaultValue="Note descriptive du rendez-vous"
            />
          </div>
          <div className="mt-3">
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectGroup>
                <SelectContent>
                  <SelectItem value="Pending">En attent</SelectItem>
                  <SelectItem value="FINISHED">Termine</SelectItem>
                  <SelectItem value="REPORTED">Reporte</SelectItem>
                </SelectContent>
              </SelectGroup>
            </Select>
            <div className="mt-2">
              <AppText weight="semibold" size="sm">
                Date du report
              </AppText>
              <Input type="date" />
            </div>
            <div className="mt-2">
              <AppText weight="semibold" size="sm">
                Horaire du report
              </AppText>
              <Input type="time" />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <AppButton variant="destructive" type="button">
              Annuler
            </AppButton>
            <AppButton>
              <Pen />
              <AppText color="white">Sauvegarder</AppText>
            </AppButton>
          </div>
        </div>
      </form>
    </Modal>
  );
}

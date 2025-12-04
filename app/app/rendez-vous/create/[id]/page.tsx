import ContentContainer from "@/app/_components/common/ContentContainer";
import ContentTitle from "@/app/_components/common/ContentTitle";
import AppText from "@/app/_components/display/AppText";
import { AppButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Plus } from "lucide-react";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <ContentContainer>
      <ContentTitle
        title="Nouveau"
        description="Creer votre rendez-vous avec un patient en remplissant les informations necessiare ci-dessous."
      />

      <form className="mt-5">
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
              <Input type="date" name="date" id="date" />
            </div>
            <div>
              <label htmlFor="time">
                <AppText size="sm" weight="semibold">
                  Horaire du rendez-vous
                </AppText>
              </label>
              <Input type="time" name="time" id="time" />
            </div>
          </div>
          <Input
            type="text"
            name="motif"
            placeholder="Motif du rendez-vous..."
          />
          <Textarea
            name="note"
            placeholder="Note descriptive pour votre rendez-vous."
          />
        </div>
        <div className="flex items-center gap-2 mt-3">
          <AppButton variant="destructive">Annuler</AppButton>
          <AppButton>
            <Plus />
            <AppText color="white">Créer</AppText>
          </AppButton>
        </div>
      </form>
    </ContentContainer>
  );
}

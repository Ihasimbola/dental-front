import ContentContainer from "@/app/_components/common/ContentContainer";
import AppText from "@/app/_components/display/AppText";
import { AppButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft,
  BarChart,
  House,
  Inbox,
  Phone,
  Plus,
  User,
} from "lucide-react";
import Link from "next/link";

type Props = {};

function Page({}: Props) {
  return (
    <div>
      <ContentContainer>
        <div>
          <AppText weight="semibold" size="lg">
            Nouveau patient
          </AppText>
          <AppText size="sm" weight="light" color="gray1">
            Veuiller remplir les champs ci-dessous
          </AppText>
        </div>

        <form className="flex flex-col gap-4 mt-2">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative  flex-1">
              <User
                size="20px"
                className="absolute top-[50%] left-2 translate-y-[-50%]"
                color="var(--color-gray1)"
              />
              <Input placeholder="nom" className="pl-8 text-gray2" />
            </div>

            <div className="relative flex-1">
              <User
                size="20px"
                className="absolute top-[50%] left-2 translate-y-[-50%]"
                color="var(--color-gray1)"
              />
              <Input placeholder="prenom" className="pl-8 text-gray2" />
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Inbox
                size="20px"
                className="absolute top-[50%] left-2 translate-y-[-50%]"
                color="var(--color-gray1)"
              />
              <Input placeholder="email" className="pl-8 text-gray2" />
            </div>

            <div className="relative flex-1">
              <BarChart
                size="20px"
                className="absolute top-[50%] left-2 translate-y-[-50%]"
                color="var(--color-gray1)"
              />
              <Input
                placeholder="age"
                type="number"
                className="pl-8 text-gray2"
              />
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <House
                size="20px"
                className="absolute top-[50%] left-2 translate-y-[-50%]"
                color="var(--color-gray1)"
              />
              <Input placeholder="adresse" className="pl-8 text-gray2" />
            </div>
            <div className="relative flex-1">
              <Phone
                size="20px"
                className="absolute top-[50%] left-2 translate-y-[-50%]"
                color="var(--color-gray1)"
              />
              <Input
                placeholder="numero de telephone"
                className="pl-8 text-gray2"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <Link href="/app/patients">
              <AppButton type="button" variant="destructive">
                <ArrowLeft />
                Annuler
              </AppButton>
            </Link>
            <AppButton type="submit">
              <Plus />
              Ajouter
            </AppButton>
          </div>
        </form>
      </ContentContainer>
    </div>
  );
}

export default Page;

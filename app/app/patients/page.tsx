import ContentContainer from "@/app/_components/common/ContentContainer";
import AppText from "@/app/_components/display/AppText";
import Patient from "@/app/_components/display/Patient";
import { patients } from "./data";
import { PlusIcon, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { AppButton } from "@/components/ui/button";
import Link from "next/link";
import ContentTitle from "@/app/_components/common/ContentTitle";

export default function Page() {
  return (
    <div>
      <ContentContainer>
        <ContentTitle
          title="Liste de vos patients"
          description="Vous pouvez editer, supprimer et voir le resultat de diagnostic pour chaque patient."
        />
        <div className="flex flex-col gap-2 md:flex-row justify-between">
          <div className="relative mt-1">
            <Search
              color="var(--color-gray2)"
              size="18px"
              className="absolute left-2 top-[50%] translate-y-[-50%]"
            />
            <Input
              placeholder="Recherche par nom et email..."
              name="search"
              className="pl-8 text-gray1 md:w-[350px]"
            />
          </div>

          <Link href="patients/create" prefetch={true}>
            <AppButton>
              <PlusIcon />
              Nouveau patient
            </AppButton>
          </Link>
        </div>
        <div className="mt-6 flex flex-col xl:grid grid-cols-2 gap-6">
          {patients.map((patient, idx) => (
            <Patient
              patient={patient.patient}
              id={patient.id}
              address={patient.address}
              age={patient.age}
              createdAt={patient.createdAt}
              email={patient.email}
              phone={patient.phone}
              gender={patient.gender as "Homme" | "Femme"}
              key={`patient-${idx}`}
            />
          ))}
        </div>
      </ContentContainer>
    </div>
  );
}

import { Eye, User } from "lucide-react";
import AppText from "../AppText";
import { AppButton } from "@/components/ui/button";

interface Props {
  patient: {
    firstname: string;
    lastname: string;
  };
  age: number;
  address: string;
  phone: string;
  email: string;
  createdAt: string;
}

function Patient(props: Props) {
  const { patient, age, address, phone, email, createdAt } = props;

  return (
    <div className="px-5 py-3 lg:flex justify-between gap-20 rounded-md border border-gray3 w-full">
      <div>
        <div className="flex gap-2 items-center">
          <User color="var(--color-primary)" />
          <div className="">
            <div className="flex gap-1">
              <AppText weight="semibold">{patient.firstname}</AppText>
              <AppText weight="semibold">{patient.lastname}</AppText>
            </div>
            <AppText weight="extralight">{age} ans</AppText>
          </div>
        </div>
        <div className="mt-3">
          <AppText color="gray1">{email}</AppText>
          <AppText color="gray1">{phone}</AppText>
          <AppText color="gray1">{address}</AppText>
        </div>
      </div>

      <div className="flex flex-col mt-4 lg:mt-0 justify-between items-start lg:items-end">
        <AppButton className="font-medium">
          <Eye />
          Resultat du diagnostic
        </AppButton>
        <AppText weight="extralight" color="gray2" size="sm" className="italic">
          {`ajoute le ${new Date(createdAt).toLocaleDateString("fr-FR", {
            year: "numeric",
            month: "long",
            day: "2-digit",
          })}`}
        </AppText>
      </div>
    </div>
  );
}

export default Patient;

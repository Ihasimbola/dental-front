import { Eye, Pen, Trash2, User } from "lucide-react";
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
    <div className="px-5 py-3 lg:flex justify-between gap-20 rounded-md border border-gray3 w-full relative">
      {/* <div className="absolute flex gap-2 top-2 left-2 bg-white/80">
        <Pen color="var(--color-black)" size="22px" />
        <Trash2 color="var(--color-red)" size="22px" />
      </div> */}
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
        <AppText weight="extralight" color="gray2" size="sm" className="italic">
          {`ajoute le ${new Date(createdAt).toLocaleDateString("fr-FR", {
            year: "numeric",
            month: "long",
            day: "2-digit",
          })}`}
        </AppText>
        <div className="flex gap-1 mt-1 lg:mt-0">
          <AppButton className="font-medium">
            <Eye />
          </AppButton>
          <AppButton variant="outline" className="font-medium">
            <Pen />
          </AppButton>
          <AppButton variant="destructive" className="font-medium">
            <Trash2 />
          </AppButton>
        </div>
      </div>
    </div>
  );
}

export default Patient;

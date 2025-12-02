import {
  BoxIcon,
  Eye,
  House,
  Mail,
  Pen,
  Phone,
  Trash2,
  User,
} from "lucide-react";
import AppText from "../AppText";
import { AppButton } from "@/components/ui/button";
import Link from "next/link";

interface Props {
  id: number;
  patient: {
    firstname: string;
    lastname: string;
  };
  age: number;
  address: string;
  phone: string;
  email: string;
  createdAt: string;
  gender: "Homme" | "Femme";
}

function Patient(props: Props) {
  const { patient, age, address, phone, email, createdAt, gender, id } = props;

  return (
    <div className="px-4 py-3 lg:flex justify-between gap-20 rounded-md border border-gray3 w-full relative">
      <div>
        <div className="flex gap-3 items-center">
          <div className="p-4 rounded-full bg-slate-100">
            <User color="var(--color-primary)" />
          </div>
          <div className="">
            <div className="flex gap-1">
              <AppText weight="bold">{patient.firstname}</AppText>
              <AppText weight="bold">{patient.lastname}</AppText>
            </div>
            <AppText weight="extralight">{age} ans</AppText>
            <AppText weight="extralight">{gender}</AppText>
          </div>
        </div>
        <div className="mt-3">
          <div className="flex gap-2 items-center">
            <Mail size="16px" />
            <AppText color="gray1">{email}</AppText>
          </div>
          <div className="flex gap-2 items-center">
            <Phone size="16px" />
            <AppText color="gray1">{phone}</AppText>
          </div>
          <div className="flex gap-2 items-center">
            <House size="16px" />
            <AppText color="gray1">{address}</AppText>
          </div>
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
          <Link href={`patients/consultation/${id}`}>
            <AppButton className="font-medium">
              <Eye />
            </AppButton>
          </Link>
          <Link href={`patients/edit/${id}`}>
            <AppButton variant="outline" className="font-medium">
              <Pen />
            </AppButton>
          </Link>
          <AppButton variant="destructive" className="font-medium">
            <Trash2 />
          </AppButton>
        </div>
      </div>
    </div>
  );
}

export default Patient;

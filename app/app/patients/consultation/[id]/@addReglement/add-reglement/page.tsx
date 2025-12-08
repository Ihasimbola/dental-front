"use client";

import ReglementForm from "@/app/_components/common/ReglementForm";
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
import { useRouter } from "next/navigation";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <Modal>
      <ReglementForm patientId={id} />
    </Modal>
  );
}

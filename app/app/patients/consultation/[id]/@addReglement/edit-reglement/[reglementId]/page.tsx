import ReglementForm from "@/app/_components/common/ReglementForm";
import Modal from "@/app/_components/display/Modal";
import { getReglement, getReglementById } from "../../../data";

export default async function Page({
  params,
}: {
  params: Promise<{ reglementId: string; id: string }>;
}) {
  const { reglementId, id } = await params;
  const reglement = getReglementById(Number(reglementId))!;

  return (
    <Modal>
      <ReglementForm
        patientId={reglement?.patientId.toString()}
        amount={reglement.amount}
        motif={reglement.motif}
        payementDate={reglement.paymentDate}
        reference={reglement.reference}
        status={reglement.status}
      />
    </Modal>
  );
}

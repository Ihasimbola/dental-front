import ModalForm from "@/app/_components/common/ModalForm";
import Modal from "@/app/_components/display/Modal";

export default function Page() {
  return (
    <Modal>
      <ModalForm
        title="Editer le traitement"
        description="Description du traitement."
        patientName="Ihasina Rasolofondraibe"
        designationPlaceholder="designation du diagnostic. Ex: Carie dentaire..."
        designation="Traitement pour rectifier la position des dents."
        isEditTreatement={true}
      />
    </Modal>
  );
}

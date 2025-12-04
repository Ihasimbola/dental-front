import ModalForm from "@/app/_components/common/ModalForm";
import Modal from "@/app/_components/display/Modal";

export default function Page() {
  return (
    <Modal>
      <ModalForm
        title="Editer le diagnostic"
        description="Description de la diagnostic."
        patientName="Ihasina Rasolofondraibe"
        designationPlaceholder="designation du diagnostic. Ex: Carie dentaire..."
        designation="Malposition des dents"
      />
    </Modal>
  );
}

import ModalForm from "@/app/_components/common/ModalForm";
import Modal from "@/app/_components/display/Modal";

export default function Page() {
  return (
    <Modal>
      <ModalForm
        title="Ajouter un diagnostic"
        description="C' est la description de la modal"
        patientName="Ihasina Rasolofondraibe"
        designationPlaceholder="designation du diagnostic. Ex: Carie dentaire..."
      />
    </Modal>
  );
}

import ConfirmDelete from "@/app/_components/common/ConfirmDelete";
import Modal from "@/app/_components/display/Modal";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Modal>
      <ConfirmDelete />
    </Modal>
  );
}

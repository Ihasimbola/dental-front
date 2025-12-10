import StockForm from "@/app/_components/common/StockForm";
import Modal from "@/app/_components/display/Modal";
import { getStockById } from "../../../data";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const stock = getStockById(id)!;

  return (
    <Modal>
      <StockForm data={stock} />
    </Modal>
  );
}

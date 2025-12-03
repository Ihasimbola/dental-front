import ModalForm from "@/app/_components/common/ModalForm";
import Modal from "@/app/_components/display/Modal";
import Link from "next/link";

export default function Page() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Link href="dashboard/details">To details page</Link>
    </div>
  );
}

export default function ConsultationLayour({
  children,
  addEdit,
  confirmDelete,
  addReglement,
}: {
  children: React.ReactNode;
  addEdit: React.ReactNode;
  confirmDelete: React.ReactNode;
  addReglement: React.ReactNode;
}) {
  return (
    <>
      {children}
      {addEdit}
      {confirmDelete}
      {addReglement}
    </>
  );
}

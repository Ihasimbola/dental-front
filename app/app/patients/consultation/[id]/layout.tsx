export default function ConsultationLayour({
  children,
  addEdit,
  confirmDelete,
}: {
  children: React.ReactNode;
  addEdit: React.ReactNode;
  confirmDelete: React.ReactNode;
}) {
  return (
    <>
      {children}
      {addEdit}
      {confirmDelete}
    </>
  );
}

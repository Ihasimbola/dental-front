export default function ConsultationLayour({
  children,
  addEdit,
}: {
  children: React.ReactNode;
  addEdit: React.ReactNode;
}) {
  return (
    <>
      {children}
      {addEdit}
    </>
  );
}

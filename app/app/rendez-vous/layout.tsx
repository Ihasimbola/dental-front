export default function RendezVousLayout({
  children,
  confirmDelete,
  edit,
}: {
  children: React.ReactNode;
  confirmDelete: React.ReactNode;
  edit: React.ReactNode;
}) {
  return (
    <>
      {children}
      {confirmDelete}
      {edit}
    </>
  );
}

export default function StocksLayout({
  children,
  addStock,
  editStock,
  deleteStock,
}: {
  children: React.ReactNode;
  addStock: React.ReactNode;
  editStock: React.ReactNode;
  deleteStock: React.ReactNode;
}) {
  return (
    <>
      {children}
      {addStock}
      {editStock}
      {deleteStock}
    </>
  );
}

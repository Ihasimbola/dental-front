export default function StocksLayout({
  children,
  addStock,
  editStock,
}: {
  children: React.ReactNode;
  addStock: React.ReactNode;
  editStock: React.ReactNode;
}) {
  return (
    <>
      {children}
      {addStock}
      {editStock}
    </>
  );
}

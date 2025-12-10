export default function StocksLayout({
  children,
  addStock,
}: {
  children: React.ReactNode;
  addStock: React.ReactNode;
}) {
  return (
    <>
      {children}
      {addStock}
    </>
  );
}

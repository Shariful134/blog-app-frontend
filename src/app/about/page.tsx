export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <h1>This is About Layout</h1>
      {children}
    </div>
  );
}

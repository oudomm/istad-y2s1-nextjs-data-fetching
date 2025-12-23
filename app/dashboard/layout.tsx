export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <main className="p-10 pt-30">{children}</main>
      </body>
    </html>
  );
}

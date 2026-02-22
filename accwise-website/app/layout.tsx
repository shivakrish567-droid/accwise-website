
export const metadata = {
  title: "ACCWISE KPO - Accounting & Payroll Outsourcing",
  description: "Premium Accounting & Payroll Support for Australian Businesses"
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{margin:0,fontFamily:'Arial, sans-serif'}}>
        {children}
      </body>
    </html>
  );
}

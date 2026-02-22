
export default function Home() {
  return (
    <main style={{padding:'60px 20px', maxWidth:'1100px', margin:'auto'}}>
      <h1 style={{fontSize:'42px', fontWeight:'bold', marginBottom:'20px'}}>
        Premium Accounting & Payroll Support for Australian Businesses
      </h1>
      <p style={{fontSize:'18px', lineHeight:'1.6', marginBottom:'40px'}}>
        ACCWISE KPO partners with Australian accounting firms and SMEs to deliver
        accurate, compliant and cost-efficient offshore accounting, payroll and
        financial reporting support.
      </p>

      <section style={{marginBottom:'50px'}}>
        <h2>Our Services</h2>
        <ul>
          <li>Accounting & Bookkeeping (Xero, MYOB support)</li>
          <li>Payroll & Compliance Support</li>
          <li>Financial Reporting & Management Reports</li>
        </ul>
      </section>

      <section style={{marginBottom:'50px'}}>
        <h2>Security & Compliance</h2>
        <p>
          We have deployed SEQRITE Endpoint Security with DLP (Data Loss Prevention)
          add-on to safeguard sensitive client financial data.
        </p>
        <ul>
          <li>Endpoint monitoring & real-time threat protection</li>
          <li>Data Loss Prevention (USB, email & file transfer control)</li>
          <li>Role-based system access</li>
          <li>Confidentiality agreements with all employees</li>
        </ul>
      </section>

      <section style={{marginBottom:'50px'}}>
        <h2>Contact</h2>
        <p>Email: info@accwise.in</p>
        <p>Website: www.accwise.in</p>
      </section>

      <footer style={{marginTop:'60px', fontSize:'14px'}}>
        © {new Date().getFullYear()} ACCWISE KPO. All Rights Reserved.
      </footer>
    </main>
  );
}

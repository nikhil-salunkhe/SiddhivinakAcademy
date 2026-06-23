import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>Siddhivinayak Academy, Urul</h3>
        <p>Residential / Hostel School (4th – 10th Std)</p>

        <p>📍 Urul, Maharashtra</p>
        <p>📞 +91 9146229353</p>
        <p>    +91 9881294438</p>

        <p className="copyright">
          © {new Date().getFullYear()} Siddhivinayak Academy. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;

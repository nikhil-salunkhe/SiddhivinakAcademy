import "./Contact.css";

/* Imported images */
import contactBg from "../assets/images/contact-bg.jpg";
import phoneIcon from "../assets/images/phone.png";
import whatsappIcon from "../assets/images/whatsapp.png";
import mailIcon from "../assets/images/mail.png";

function Contact() {
  return (
    <section className="contact-page">

      {/* HERO */}
      <div
        className="contact-hero"
        style={{ backgroundImage: `url(${contactBg})` }}
      >
        <h1>Contact Us</h1>
        <p>Reach Siddhivinayak Academy with one tap</p>
      </div>

      {/* QUICK CONTACT */}
      <div className="contact-actions">

        {/* Call */}
        <a href="tel:+919146229353" className="action-card">
          <img src={phoneIcon} alt="Call" />
          <h3>Call Us</h3>
          <p>+91 91462 29353</p>
        </a>

        {/* WhatsApp */}
        <a
          href="https://wa.me/919146229353"
          target="_blank"
          rel="noopener noreferrer"
          className="action-card"
        >
          <img src={whatsappIcon} alt="WhatsApp" />
          <h3>WhatsApp</h3>
          <p>Chat with us instantly</p>
        </a>

        {/* Email */}
        <a
          href="mailto:siddhivinayakacademy@gmail.com"
          className="action-card"
        >
          <img src={mailIcon} alt="Email" />
          <h3>Email</h3>
          <p>siddhivinayakacademy@gmail.com</p>
        </a>

        {/* Location (NO IMAGE) */}
        <a
          href="https://www.google.com/maps/search/?api=1&query=Siddhivinayak+Academy+Urul+Maharashtra"
          target="_blank"
          rel="noopener noreferrer"
          className="action-card"
        >
          <span style={{ fontSize: "32px" }}>📍</span>
          <h3>School Location</h3>
          <p>Open in Google Maps</p>
        </a>

      </div>

      {/* OFFICE TIME */}
      <div className="contact-info">
        <h2>Office Timings</h2>
        <p>🗓️ Monday – Saturday</p>
        <p>⏰ 9:00 AM – 5:00 PM</p>
        <p>🏫 Siddhivinayak Academy, Urul, Maharashtra</p>
      </div>

    </section>
  );
}

export default Contact;

import { useState } from "react";
import "./Home.css";

import hero from "../assets/images/hostel.jpg";
import banner from "../assets/images/banner.jpg";
import ground from "../assets/images/ground.jpg";
import hostelRoom from "../assets/images/hostel-room.jpg";
import food from "../assets/images/food.jpg";
import study from "../assets/images/study.jpg";

function Home() {
  const [isMarathi, setIsMarathi] = useState(false);

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="hero">
        <img
          src={hero}
          alt="Siddhivinayak Academy Hostel"
          className="hero-img"
        />

        <div className="hero-content">
          <h1>Siddhivinayak Academy, Urul</h1>
          <p>Residential / Hostel School for 4th to 10th Standard</p>

          <button className="hero-btn" aria-label="Admission Open">
            Admission Open 2026–27
          </button>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="features">
        <h2>Why Choose Our Academy?</h2>

        <div className="feature-grid">
          <div className="feature-card">🏫 Quality Education</div>
          <div className="feature-card">🏠 Safe Hostel Facility</div>
          <div className="feature-card">📘 Daily Supervised Study</div>
          <div className="feature-card">🛡️ Discipline & Security</div>
          <div className="feature-card">👨‍🏫 Experienced Teachers</div>
          <div className="feature-card">🌳 Clean & Green Campus</div>
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}
      <section className="about">
        <div className="about-text">
          <h3>About Siddhivinayak Academy</h3>

          <p>
            Siddhivinayak Academy, Urul is a residential school committed to
            disciplined education, quality teaching, and safe hostel facilities.
            We focus on academic excellence, holistic development, and moral
            values.
          </p>

          <div className="about-images">
            <img
              src={banner}
              alt="Academy Banner"
              loading="lazy"
            />
            <img
              src={ground}
              alt="Academy Playground"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ================= HOSTEL SECTION ================= */}
      <section className="hostel-section">
        <h2>Our Hostel Facilities</h2>

        <div className="hostel-grid">
          <div className="hostel-card">
            <img
              src={hostelRoom}
              alt="Hostel Room"
              loading="lazy"
            />
            <p>Separate Hostel for Boys</p>
          </div>

          <div className="hostel-card">
            <img
              src={food}
              alt="Nutritious Food Facility"
              loading="lazy"
            />
            <p>Nutritious Food & Meals</p>
          </div>

          <div className="hostel-card">
            <img
              src={study}
              alt="Meditation and Study Room"
              loading="lazy"
            />
            <p>Meditation Room</p>
          </div>
        </div>
      </section>

      {/* ================= OFFICE TIMING ================= */}
      <section className="office-time">
        <h2>Academy Office Timings</h2>

        <div className="office-card">
          <div className="office-row">
            <span>🗓️ Monday – Saturday</span>
            <strong>9:00 AM – 5:00 PM</strong>
          </div>

          <div className="office-row">
            <span>⏰ Sunday</span>
            <strong>Closed</strong>
          </div>

          <div className="office-row">
            <span>📞 Admission Enquiry</span>
            <strong>10:00 AM – 4:00 PM</strong>
          </div>

          <p className="office-note">
            📌 Parents are requested to visit the office during working hours only.
          </p>
        </div>

        {/* CLICK TO CALL */}
        <div className="call-now">
          <a
            href="tel:+919881294438"
            aria-label="Call for admission enquiry"
          >
            📞 Call for Admission Enquiry
          </a>
        </div>
      </section>

      {/* ================= LOCATION ================= */}
      <section className="office-location">
        <h2>Academy Office Address</h2>

        <div className="location-card">
          <p className="address-text">
            📍 <strong>Siddhivinayak Academy</strong><br />
            Urul, Tal. Patan,<br />
            Satara, Maharashtra – 415109
          </p>

          <div className="map-container">
            <iframe
              title="Siddhivinayak Academy Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3183.3159749156416!2d74.0339479!3d17.3599349!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc18973e6ff8a97%3A0xb16afb5b8562a3bb!2sShri%20Siddhivinayak%20Academy%20and%20English%20Medium%20School%20Urul!5e1!3m2!1sen!2sin!4v1768567731778!5m2!1sen!2sin"
              width="100%"
              height="260"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* ================= HOLIDAY NOTICE ================= */}
      <section className="holiday-notice">
        <h2>Holiday Notice</h2>

        <p className="holiday-text">
          {isMarathi
            ? "📌 कृपया लक्षात घ्या: रविवारी व सार्वजनिक सुट्टीच्या दिवशी अकॅडमी कार्यालय बंद राहील."
            : "📌 Please note: The academy office will remain closed on Sundays and public holidays."}
        </p>

        <button
          className="translate-btn"
          onClick={() => setIsMarathi(!isMarathi)}
          aria-label="Translate holiday notice"
        >
          {isMarathi ? "Translate to English" : "मराठीत पहा"}
        </button>
      </section>

      {/* ================= NOTICE ================= */}
      <section className="notice">
        📢 Admissions are open for Hostel Students
      </section>
    </>
  );
}

export default Home;

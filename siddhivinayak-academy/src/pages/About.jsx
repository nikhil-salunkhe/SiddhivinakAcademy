import { useState, useEffect } from "react";
import "./About.css";

// Images
import campus from "../assets/images/campus.jpg";
import classroom from "../assets/images/classroom.jpg";
import hostel from "../assets/images/hostel.jpg";

// Achievement images (ADD YOUR 5 PHOTOS HERE)
import ach1 from "../assets/images/achievement1.jpg";
import ach2 from "../assets/images/achievement2.jpg";
import ach3 from "../assets/images/achievement3.jpg";
import ach4 from "../assets/images/achievement4.jpg";
import ach5 from "../assets/images/achievement5.jpg";

function About() {
  const achievements = [ach1, ach2, ach3, ach4, ach5];
  const [current, setCurrent] = useState(0);

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % achievements.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [achievements.length]);

  return (
    <section className="about page-animate">
      {/* HERO */}
      <div className="about-hero">
        <h1>About Siddhivinayak Academy</h1>
        <p>Residential / Hostel School for 5th to 10th Standard</p>
      </div>

      {/* INTRO */}
      <div className="intro-section">
        <img src={campus} alt="Campus" />
        <div className="intro-text">
          <h2>Who We Are</h2>
          <p>
            Siddhivinayak Academy, Urul is a premier residential school committed
            to academic excellence, discipline, and holistic student development.
          </p>
        </div>
      </div>

      {/* VISION / MISSION */}
      <div className="vision-mission">
        <div className="vm-card">
          <h3>🎯 Our Vision</h3>
          <p>To develop disciplined and responsible students.</p>
        </div>
        <div className="vm-card">
          <h3>🚀 Our Mission</h3>
          <p>To provide quality education in a safe residential environment.</p>
        </div>
        <div className="vm-card">
          <h3>⭐ Why Choose Us?</h3>
          <ul>
            <li>Experienced Teachers</li>
            <li>Safe Hostel Facility</li>
            <li>Daily Supervised Study</li>
            <li>Focus on Discipline</li>
          </ul>
        </div>
      </div>

      {/* ACHIEVEMENTS SLIDER */}
      <div className="achievement-section">
        <h2>Our Achievements</h2>

        <div className="slider">
          <img
            src={achievements[current]}
            alt="Achievement"
            className="slide-image"
          />

          <button
            className="nav prev"
            onClick={() =>
              setCurrent(
                current === 0 ? achievements.length - 1 : current - 1
              )
            }
          >
            ❮
          </button>

          <button
            className="nav next"
            onClick={() =>
              setCurrent((current + 1) % achievements.length)
            }
          >
            ❯
          </button>
        </div>

        {/* Dots */}
        <div className="dots">
          {achievements.map((_, index) => (
            <span
              key={index}
              className={current === index ? "dot active" : "dot"}
              onClick={() => setCurrent(index)}
            ></span>
          ))}
        </div>
      </div>

      {/* HOSTEL & CLASSROOM */}
      <div className="hostel-classroom">
        <div className="img-card">
          <img src={hostel} alt="Hostel" />
          <h4>🏠 Hostel Facility</h4>
          <p>Safe and disciplined residential environment.</p>
        </div>
        <div className="img-card">
          <img src={classroom} alt="Classroom" />
          <h4>📘 Modern Classrooms</h4>
          <p>Interactive and quality learning spaces.</p>
        </div>
      </div>

      {/* LOCATION */}
      <div className="location-section">
        <p>📍 Location: Urul, Maharashtra</p>
      </div>
    </section>
  );
}

export default About;

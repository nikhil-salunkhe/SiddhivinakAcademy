import React, { useState } from "react";
import "./Staff.css";

/* Images (ONLY for leadership) */
import founder from "../assets/images/founder.jpg";
import principal from "../assets/images/principal.jpg";
import vicePrincipal from "../assets/images/vice-principal.jpg";
import management from "../assets/images/management.jpg";

function Staff() {
  const [isMarathi, setIsMarathi] = useState(true);

  return (
    <section className="staff-page">
      {/* HERO WITH FOUNDER */}
      <div className="staff-hero">
        <h1>Our Leadership & Staff</h1>
        <p>Guided by strong leadership and supported by dedicated educators</p>

        <div className="founder-card">
          <img src={founder} alt="Founder" />

          <div className="founder-info">
            <h2>श्री. निवासराव शामराव निकम</h2>
            <p className="founder-role">Founder & Visionary</p>

            <p className="founder-desc">
              {isMarathi
                ? "आमच्या अकॅडमी अध्यक्ष श्री. निवासराव शामराव निकम यांची ओळख करून घ्या—शाळेच्या व्यवस्थापन मंडळाचे दूरदृष्टी असलेले नेतृत्व. शिक्षण/उद्योग क्षेत्रातील २० वर्षांच्या अनुभवामुळे ते समृद्ध ज्ञान व कौशल्य घेऊन आमच्या शाळेच्या ध्येयाला पुढे नेण्यासाठी कार्यरत आहेत. त्यांच्या मार्गदर्शनाखाली आमची शाळा शैक्षणिक उत्कृष्टता, सर्जनशीलता आणि वैयक्तिक विकासाला चालना देणारे जागतिक दर्जाचे शिक्षण वातावरण निर्माण करण्याचा प्रयत्न करते. विद्यार्थ्यांना आत्मविश्वासपूर्ण, करुणाशील आणि जबाबदार जागतिक नागरिक बनवण्यासाठी ते कटिबद्ध आहेत. विद्यार्थ्यांना सर्वोत्तम शिक्षण व संधी मिळाव्यात यासाठी ते शाळा प्रशासन, शिक्षक आणि पालकांसोबत निकट सहकार्याने काम करतात. आमच्या शाळा व शैक्षणिक समुदायाचे नेतृत्व त्यांच्याकडे असल्याचा आम्हाला अभिमान आहे!"
                : "Meet Chairman Of Our Academy Shri Nivasrao Nikam, the visionary leader of our school's governing body. With 20 years of experience in education/industry, he brings a wealth of knowledge and expertise to drive our school's mission forward. Under his guidance, our school aims to provide a world-class learning environment that fosters academic excellence, creativity, and personal growth. He is passionate about empowering students to become confident, compassionate, and responsible global citizens. He works closely with the school administration, teachers, and parents to ensure our students receive the best possible education and opportunities. We're honored to have him leading our school and academic community!"}
            </p>

            <button
              className="translate-btn"
              onClick={() => setIsMarathi(!isMarathi)}
            >
              {isMarathi ? "Translate to English" : "मराठीत पहा"}
            </button>

            <div className="founder-contact">
              <a href="tel:+919881294438">📞 +91 98812 94438</a>
              <a href="mailto:siddhivinayakacademy@gmail.com">✉️ Email</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Staff;

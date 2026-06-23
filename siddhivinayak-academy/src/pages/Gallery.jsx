import "./Gallery.css";

import hostel from "../assets/images/hostel.jpg";
import classroom from "../assets/images/classroom.jpg";
import ground from "../assets/images/ground.jpg";
import play from "../assets/images/play.jpg";
import computerlab from "../assets/images/computerlab.jpg";
import ncc from "../assets/images/ncc.jpg";

/* EVENT IMAGES */
import event1 from "../assets/images/event1.jpg";
import event2 from "../assets/images/event2.jpg";
import event3 from "../assets/images/event3.jpg";
import eve1 from "../assets/images/eve1.jpg";
import eve2 from "../assets/images/eve2.jpg";
import eve3 from "../assets/images/eve3.jpg";
import eve4 from "../assets/images/eve4.jpg";
import eve5 from "../assets/images/eve5.jpg";

/* EVENT VIDEOS */
import eventVideo1 from "../assets/images/event1.mp4";
import eventVideo2 from "../assets/images/event2.mp4";
import eventVideo3 from "../assets/images/eventVideo3.mp4"
import eventVideo4 from "../assets/images/eventVideo4.mp4"

function Gallery() {
  return (
    <div className="gallery-page page-animate">
      {/* HERO */}
      <section className="gallery-hero">
        <h1>Our Academy Gallery</h1>
        <p>Explore campus life, facilities, and memorable moments</p>
      </section>

      {/* HOSTEL & CAMPUS */}
      <section className="gallery-section">
        <h2>Hostel & Residential Areas</h2>
        <div className="gallery-grid">
          <div className="gallery-card">
            <img src={hostel} alt="Hostel" />
            <p>Student Hostel</p>
          </div>
          <div className="gallery-card">
            <img src={ground} alt="ground" />
            <p>Playground</p>
          </div>
          <div className="gallery-card">
            <img src={play} alt="play" />
            <p>Familiar & Happy Climat to Students</p>
          </div>
        </div>
      </section>

      {/* CLASSROOMS & LABS */}
      <section className="gallery-section light">
        <h2>Classrooms & Labs</h2>
        <div className="gallery-grid">
          <div className="gallery-card">
            <img src={classroom} alt="Classroom" />
            <p>Smart Classrooms</p>
          </div>
          <div className="gallery-card">
            <img src={computerlab} alt="Computer Lab" />
            <p>Computer Lab</p>
          </div>
          <div className="gallery-card">
            <img src={ncc} alt="Hostel Students" />
            <p>Hostel Students</p>
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section className="gallery-section events">
        <h2>Previous Years Events & Activities</h2>
        <p className="section-subtitle">
         sports events
        </p>

        {/* EVENT PHOTOS */}
        <div className="event-media-grid">
          <div className="event-card">
            <img src={event1} alt="Annual Day" />
            <span></span>
          </div>

          <div className="event-card">
            <img src={event2} alt="Sports Day" />
            <span></span>
          </div>

          <div className="event-card">
            <img src={event3} alt="Cultural Program" />
            <span></span>
          </div>
        </div>

        <p className="section-subtitle">
         Cultural Program
        </p>
        {/* EVENT PHOTOS */}
        <div className="event-media-grid">
          <div className="event-card">
            <img src={eve1} alt="Annual Day" />
            <span></span>
          </div>

          <div className="event-card">
            <img src={eve2} alt="Sports Day" />
            <span></span>
          </div>

          <div className="event-card">
            <img src={eve3} alt="Cultural Program" />
            <span></span>
          </div>

        </div>


        {/* SMALL VIDEOS (CLEAN & CENTERED) */}
        <div className="video-grid">
          <div className="video-card">
            <video controls preload="metadata" poster={event1}>
              <source src={eventVideo1} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <p>Shooting Session in academic Activity</p>
          </div>

          <div className="video-card">
            <video controls preload="metadata" poster={event2}>
              <source src={eventVideo2} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <p>Sports Event Moments</p>
          </div>

          <div className="video-card">
            <video controls preload="metadata" poster={eve4}>
              <source src={eventVideo3} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <p>Academy Parade</p>
          </div>

          <div className="video-card">
            <video controls preload="metadata" poster={eve3}>
              <source src={eventVideo4} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <p>Republic Day</p>
          </div>
          </div>
    
      </section>

      {/* FOOTER */}
      <section className="gallery-footer">
        <p>
          Visit <strong>Siddhivinayak Academy, Urul</strong> to experience our
          vibrant campus life in person!
        </p>
      </section>
    </div>
  );
}

export default Gallery;

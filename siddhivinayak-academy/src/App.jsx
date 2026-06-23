import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

/* Common Components */
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

/* Pages */
import Home from "./pages/Home";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Staff from "./pages/Staff";
import Contact from "./pages/Contact";

/* Global Styles */
import "./index.css";

function App() {
  return (
    <Router>
      {/* Website Header */}
      <Navbar />

      {/* Main Page Content */}
      <main style={{ minHeight: "80vh" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/staff" element={<Staff />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      {/* Website Footer */}
      <Footer />
    </Router>
  );
}

export default App;

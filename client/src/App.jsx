import React, { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useLocation,
} from "react-router-dom";
import { motion } from "framer-motion";
import "./App.css";

const navigation = [
  { label: "ראשי", path: "/" },
  { label: "גלריה", path: "/gallery" },
  { label: "פרויקטים", path: "/projects" },
  { label: "האמן", path: "/about" },
  { label: "יצירת קשר", path: "/contact" },
];

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

function Navbar() {
  return (
    <header className="site-header">
      <NavLink to="/" className="site-logo">
        GRAFFITI<span>ART</span>
      </NavLink>

      <nav className="site-navigation">
        {navigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `nav-item ${isActive ? "active" : ""}`
            }
            end={item.path === "/"}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <NavLink to="/contact" className="header-contact">
        בואו ניצור יחד
        <span>↗</span>
      </NavLink>
    </header>
  );
}

function Home() {
  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="hero-background-text">CREATE</div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <span className="hero-eyebrow">
            ART WITHOUT LIMITS
          </span>

          <h1>
            הקיר הוא
            <br />
            <span>רק ההתחלה.</span>
          </h1>

          <p>
            צבע, תנועה, דמיון ואמנות שהופכת כל חלל
            למשהו שאי אפשר להתעלם ממנו.
          </p>

          <div className="hero-actions">
            <NavLink to="/gallery" className="primary-button">
              גלו את העבודות <span>↗</span>
            </NavLink>

            <NavLink to="/contact" className="secondary-button">
              יש לכם רעיון?
            </NavLink>
          </div>
        </motion.div>

        <div className="hero-side-note">
          <span>01 / 05</span>
          <span>STREET ART · CUSTOM ART</span>
        </div>

        <div className="hero-bottom-label">
          <span className="scroll-line"></span>
          SCROLL TO EXPLORE
        </div>
      </section>

      <section className="intro-section">
        <span className="section-kicker">BEYOND THE WALL</span>
        <h2>
          אמנות שלא נשארת
          <span> בתוך המסגרת.</span>
        </h2>
        <p>
          כל יצירה מתחילה ברעיון. מכאן מתחיל המסע להפוך
          אותו למשהו מוחשי, צבעוני וייחודי.
        </p>
        <NavLink to="/about" className="text-link">
          קצת על האמן <span>←</span>
        </NavLink>
      </section>

      <section className="home-gallery-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">SELECTED WORKS</span>
            <h2>מהקיר אל העיניים</h2>
          </div>
          <NavLink to="/gallery" className="text-link">
            לכל העבודות ↗
          </NavLink>
        </div>

        <div className="gallery-placeholder-grid">
          <div className="gallery-placeholder placeholder-one">
            <span>01</span>
            <p>העבודות שלך יופיעו כאן</p>
          </div>
          <div className="gallery-placeholder placeholder-two">
            <span>02</span>
            <p>יצירות מקוריות</p>
          </div>
          <div className="gallery-placeholder placeholder-three">
            <span>03</span>
            <p>אמנות בהתאמה אישית</p>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <span className="section-kicker">HAVE AN IDEA?</span>
        <h2>בואו נהפוך רעיון לאמנות.</h2>
        <NavLink to="/contact" className="primary-button">
          דברו איתי ↗
        </NavLink>
      </section>
    </main>
  );
}

function Gallery() {
  return (
    <main className="inner-page">
      <span className="section-kicker">THE ART COLLECTION</span>
      <h1 className="page-title">הגלריה</h1>
      <p className="page-description">
        אוסף היצירות, הקירות והעבודות שנוצרו לאורך הדרך.
      </p>
      <div className="empty-state">
        <span>01</span>
        <h2>כאן תוצג הגלריה</h2>
        <p>בשלב הבא נחבר לכאן תמונות וסרטונים שיועלו לאתר.</p>
      </div>
    </main>
  );
}

function Projects() {
  return (
    <main className="inner-page">
      <span className="section-kicker">SELECTED PROJECTS</span>
      <h1 className="page-title">פרויקטים</h1>
      <p className="page-description">
        עבודות מיוחדות, שיתופי פעולה ויצירות בהתאמה אישית.
      </p>
      <div className="empty-state">
        <span>02</span>
        <h2>הפרויקטים בדרך</h2>
        <p>כאן נציג פרויקטים נבחרים ואת הסיפור מאחורי כל אחד מהם.</p>
      </div>
    </main>
  );
}

function About() {
  return (
    <main className="inner-page">
      <span className="section-kicker">THE ARTIST</span>
      <h1 className="page-title">מאחורי הצבע</h1>
      <p className="page-description">
        לכל אמן יש דרך משלו לספר סיפור. כאן נכיר את האדם שמאחורי היצירות.
      </p>
      <div className="empty-state">
        <span>03</span>
        <h2>הסיפור של האמן</h2>
        <p>נוסיף כאן תמונה, ביוגרפיה וסיפור אישי-אמנותי.</p>
      </div>
    </main>
  );
}
function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const response = await fetch(
        "https://formspree.io/f/mdegrwpd",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      if (!response.ok) throw new Error("שליחה נכשלה");

      setStatus("ההודעה נשלחה בהצלחה! תודה שפניתם אליי.");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("משהו השתבש בשליחה. נסו שוב.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="inner-page contact-page">
      <span className="section-kicker">LET'S CREATE SOMETHING</span>
      <h1 className="page-title">בואו נדבר.</h1>
      <p className="page-description">
        יש לכם קיר, רעיון או פרויקט בראש? אשמח לשמוע.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="איך קוראים לכם?"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="כתובת המייל שלכם"
          value={form.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="ספרו לי על הרעיון או הפרויקט שלכם..."
          rows="6"
          value={form.message}
          onChange={handleChange}
          required
        />

        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? "שולח..." : "שליחת הודעה ↗"}
        </button>

        {status && <p className="contact-status">{status}</p>}
      </form>
    </main>
  );
}

function NotFound() {
  return (
    <main className="inner-page">
      <h1 className="page-title">404</h1>
      <p className="page-description">העמוד שחיפשתם לא נמצא.</p>
      <NavLink to="/" className="primary-button">
        חזרה לעמוד הראשי
      </NavLink>
    </main>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <NavLink to="/" className="site-logo">
        GRAFFITI<span>ART</span>
      </NavLink>
      <p>אמנות. צבע. חופש יצירתי.</p>
      <span>© {new Date().getFullYear()} All rights reserved</span>
    </footer>
  );
}

function AppLayout() {
  return (
    <>
      <ScrollToTop />
      <div className="app-shell">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

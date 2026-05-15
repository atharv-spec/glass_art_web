import { useState, useEffect, useRef } from "react";
import "../assets/style/about.css";

// ⚠️ APNA URL YAHA PASTE KARO (Step 3.7 wala)
const SHEET_API_URL = "https://script.google.com/macros/s/AKfycbytNmJJa2q_gWE9VFpW1TZmY9CiZZJbowGwaaVzmPpVZVOkxnC0OmT0AfTX6jLMMj0l/exec";
const services = [
  { name: "Toughened Glass Work", desc: "High-strength safety glass for doors, windows and building facades", icon: "🔲" },
  { name: "Slim Profile Systems", desc: "Modern slim aluminium profile solutions for clean architectural finishes", icon: "📐" },
  { name: "Shower Enclosures", desc: "Custom frameless and semi-frameless shower cubicles", icon: "🚿" },
  { name: "Glass Partitions", desc: "Elegant office and home partition solutions with frameless finish", icon: "🪟" },
  { name: "Sliding Systems", desc: "Smooth sliding door and window systems for residential & commercial use", icon: "🚪" },
  { name: "Spider Glazing", desc: "Structural glass facades with precision point-fixed spider fittings", icon: "🕸️" },
  { name: "Railings", desc: "Premium glass railings for balconies, staircases, and terraces", icon: "🛡️" },
  { name: "Glass Facades", desc: "Modern glass facade systems for commercial and institutional buildings", icon: "🏢" },
  { name: "Customized Solutions", desc: "Bespoke glass designs tailored to enhance every space with elegance and strength", icon: "✨" },
];

const milestones = [
  { year: "2001", title: "Founded", desc: "The Glass Art was founded in Bhopal" },
  { year: "2008", title: "100+ Projects", desc: "Crossed our first century of completed projects" },
  { year: "2015", title: "Expert Team", desc: "Built a team of 30+ skilled craftsmen" },
  { year: "2020", title: "500+ Projects", desc: "Became Bhopal's most trusted glass contractor" },
  { year: "2024", title: "23 Years Strong", desc: "Continuing to innovate and deliver excellence" },
];

function useOnScreen(ref, threshold = 0.2) {
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return vis;
}

function CountUp({ target, trigger }) {
  const num = parseInt(target) || 0;
  const suffix = target.replace(/[0-9]/g, "");
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let s = 0;
    const inc = num / (1500 / 16);
    const t = setInterval(() => {
      s += inc;
      if (s >= num) { setCount(num); clearInterval(t); }
      else setCount(Math.floor(s));
    }, 16);
    return () => clearInterval(t);
  }, [trigger, num]);
  return <>{count}{suffix}</>;
}

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const vis = useOnScreen(ref);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export default function About() {
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});
  const [openSvc, setOpenSvc] = useState(0);
  const statsRef = useRef(null);
  const statsVis = useOnScreen(statsRef);

 const handleSubmit = async () => {
  // Validation
  const err = {};
  if (!formData.name.trim()) err.name = "Required";
  if (!formData.phone.trim()) err.phone = "Required";
  else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, "")))
    err.phone = "Enter 10-digit number";
  if (Object.keys(err).length) { 
    setErrors(err); 
    return; 
  }

  setErrors({});

  try {
    // Google Sheet pe data bhejo
    await fetch(SHEET_API_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        message: formData.message.trim() || "No message",
      }),
    });

    // Success
    setSent(true);
    setFormData({ name: "", phone: "", message: "" });
    setTimeout(() => setSent(false), 4000);
    
  } catch (error) {
    console.error("Error:", error);
    alert("Kuch problem hui. Please try again ya call karo: +91 73894 04335");
  }
};

  return (
    <div className="about">

      {/* ══════════ HERO ══════════ */}
      <section className="ab-hero">
        <div className="ab-hero__decor ab-hero__decor--1" />
        <div className="ab-hero__decor ab-hero__decor--2" />
        <div className="ab-hero__pattern" />

        <div className="ab-hero__content">
          <div className="ab-hero__badge">
            <span className="ab-hero__badge-dot" />
            About The Glass Art · Since 2001
          </div>

          <h1 className="ab-hero__title">
            We Don't Just Install Glass.
            <br />
            <span>We Craft Experiences.</span>
          </h1>

          <p className="ab-hero__lead">
            23 years of delivering premium glass and profile solutions for
            modern residential and commercial spaces across Madhya Pradesh.
          </p>

          <div className="ab-hero__chips">
            {[
              "Quality Certified",
              "500+ Projects",
              "Timely Delivery",
              "Expert Team",
            ].map(t => (
              <span key={t} className="ab-hero__chip">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ STATS ══════════ */}
      <section className="ab-stats" ref={statsRef}>
        <div className="ab-stats__container">
          {[
            { val: "23+", lbl: "Years Experience" },
            { val: "500+", lbl: "Projects Done" },
            { val: "50+", lbl: "Skilled Experts" },
            { val: "100%", lbl: "Satisfaction" },
          ].map((s, i) => (
            <div
              key={s.lbl}
              className={`ab-stat ${statsVis ? "ab-stat--in" : ""}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <span className="ab-stat__val">
                <CountUp target={s.val} trigger={statsVis} />
              </span>
              <span className="ab-stat__lbl">{s.lbl}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ STORY + TIMELINE ══════════ */}
      <section className="ab-story">
        <div className="ab-story__container">
          <Reveal className="ab-story__left">
            <span className="section-tag">Our Story</span>
            <h2 className="section-title">
              Built on Trust.
              <br />
              <span>Proven by Results.</span>
            </h2>
            <p className="ab-story__text">
              From a small workshop in 2001 to Bhopal's most trusted glass
              contractor — our journey has been defined by quality
              craftsmanship, premium materials, and unwavering commitment to
              customer satisfaction.
            </p>
            <p className="ab-story__text">
              Whether it's a residential project, commercial space, or fully
              customized glass solution — we bring the same level of care,
              precision, and expertise to every job we take.
            </p>
            <a href="tel:+917389404335" className="btn btn--primary">
              Get Free Consultation
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </Reveal>

          <Reveal className="ab-story__right" delay={0.15}>
            <div className="ab-timeline">
              <div className="ab-timeline__line" />
              {milestones.map((m, i) => (
                <div key={m.year} className="ab-timeline__item">
                  <div className="ab-timeline__dot" />
                  <div className="ab-timeline__body">
                    <span className="ab-timeline__year">{m.year}</span>
                    <h4 className="ab-timeline__title">{m.title}</h4>
                    <p className="ab-timeline__desc">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════ SERVICES — Accordion ══════════ */}
      <section className="ab-services">
        <div className="section-head">
          <span className="section-tag">What We Do</span>
          <h2 className="section-title">
            Our <span>Specializations</span>
          </h2>
          <p className="section-sub">
            Comprehensive glass solutions for every project type.
          </p>
        </div>

        <div className="ab-services__list">
          {services.map((svc, i) => (
            <div
              key={svc.name}
              className={`ab-svc ${openSvc === i ? "ab-svc--open" : ""}`}
              onClick={() => setOpenSvc(openSvc === i ? -1 : i)}
            >
              <div className="ab-svc__head">
                <span className="ab-svc__num">0{i + 1}</span>
                <span className="ab-svc__icon">{svc.icon}</span>
                <h3 className="ab-svc__name">{svc.name}</h3>
                <button className="ab-svc__toggle">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d={openSvc === i ? "M5 12h14" : "M12 5v14M5 12h14"} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                  </svg>
                </button>
              </div>
              <div className="ab-svc__body">
                <p>{svc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ CONTACT ══════════ */}
      <section className="ab-contact">
        <div className="section-head">
          <span className="section-tag">Get in Touch</span>
          <h2 className="section-title">
            Let's <span>Connect</span>
          </h2>
          <p className="section-sub">
            Reach out for premium glass solutions and a free site visit.
          </p>
        </div>

        <div className="ab-contact__grid">
          <Reveal className="ab-contact__info">
            <div className="ab-contact__intro">
              <h3>Visit, Call or Email Us</h3>
              <p>
                We're here to provide the right solution with quality
                workmanship and professional service.
              </p>
            </div>

            <div className="ab-contact__items">
              {[
                { icon: "📍", label: "Address", value: <>Shop No.1, Starling Enclave,<br />Shahpura, Bhopal, M.P.</> },
                { icon: "📞", label: "Phone", value: <a href="tel:+917389404335">+91 73894 04335</a> },
                { icon: "✉", label: "Email", value: <a href="mailto:atharvrajoria908@gmail.com">atharvrajoria908@gmail.com</a> },
                { icon: "🕒", label: "Working Hours", value: "Monday – Saturday · 9 AM – 7 PM" },
              ].map(c => (
                <div key={c.label} className="ab-contact__item">
                  <div className="ab-contact__item-icon">{c.icon}</div>
                  <div className="ab-contact__item-body">
                    <span className="ab-contact__item-lbl">{c.label}</span>
                    <p className="ab-contact__item-val">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="ab-contact__form-wrap" delay={0.15}>
            <div className="ab-form">
              <div className="ab-form__head">
                <h3>Send an Enquiry</h3>
                <p>We'll get back to you within 24 hours</p>
              </div>

              {sent && (
                <div className="ab-form__success">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Message sent! We'll contact you shortly.
                </div>
              )}

              <div className="ab-form__field">
                <label>Your Name <span>*</span></label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  className={errors.name ? "ab-form__input--err" : ""}
                  onChange={e => {
                    setFormData({ ...formData, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: "" });
                  }}
                />
                {errors.name && <span className="ab-form__err">{errors.name}</span>}
              </div>

              <div className="ab-form__field">
                <label>Phone Number <span>*</span></label>
                <input
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={formData.phone}
                  className={errors.phone ? "ab-form__input--err" : ""}
                  onChange={e => {
                    setFormData({ ...formData, phone: e.target.value });
                    if (errors.phone) setErrors({ ...errors, phone: "" });
                  }}
                />
                {errors.phone && <span className="ab-form__err">{errors.phone}</span>}
              </div>

              <div className="ab-form__field">
                <label>Message / Requirement</label>
                <textarea
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button className="ab-form__submit" onClick={handleSubmit}>
                Send Enquiry
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
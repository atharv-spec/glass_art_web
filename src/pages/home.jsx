import { useState, useEffect, useRef } from "react";
import "../assets/style/home.css";

const defaultCategories = [
  { id: 1, name: "Toughened Glass", desc: "Strong safety glass", icon: "🔲", color: "#0c87eb", items: [] },
  { id: 2, name: "Slim Profiles", desc: "Modern aluminium systems", icon: "📐", color: "#8b5cf6", items: [] },
  { id: 3, name: "Shower Enclosures", desc: "Frameless cubicles", icon: "🚿", color: "#06b6d4", items: [] },
  { id: 4, name: "Spider Glazing", desc: "Structural facades", icon: "🕸️", color: "#f59e0b", items: [] },
  { id: 5, name: "Glass Railings", desc: "Premium railings", icon: "🛡️", color: "#10b981", items: [] },
  { id: 6, name: "Mirror Work", desc: "Custom mirrors", icon: "🪞", color: "#ec4899" , items: [] },
];

const stats = [
  { value: "23+", label: "Years Excellence" },
  { value: "500+", label: "Projects Delivered" },
  { value: "50+", label: "Skilled Experts" },
  { value: "100%", label: "Satisfaction" },
];

const features = [
  { icon: "🛡️", title: "Premium Quality", desc: "Toughened safety glass certified to international standards" },
  { icon: "⚡", title: "Fast Delivery", desc: "On-time project completion with professional installation" },
  { icon: "💎", title: "Custom Design", desc: "Bespoke glass solutions tailored to your unique requirements" },
  { icon: "🏆", title: "23+ Years Trust", desc: "Bhopal's most trusted glass contractor since 2001" },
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
    const inc = num / (1800 / 16);
    const t = setInterval(() => {
      s += inc;
      if (s >= num) { setCount(num); clearInterval(t); }
      else setCount(Math.floor(s));
    }, 16);
    return () => clearInterval(t);
  }, [trigger, num]);
  return <>{count}{suffix}</>;
}

function StatBox({ stat, index }) {
  const ref = useRef(null);
  const vis = useOnScreen(ref);
  return (
    <div
      ref={ref}
      className={`stat-box ${vis ? "stat-box--in" : ""}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <span className="stat-box__val">
        <CountUp target={stat.value} trigger={vis} />
      </span>
      <span className="stat-box__lbl">{stat.label}</span>
    </div>
  );
}

export default function Home() {
  const [categories, setCategories] = useState(defaultCategories);
  const [activeCategory, setActiveCategory] = useState(null);
  const [lightboxImg, setLightboxImg] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("tga_categories");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const merged = defaultCategories.map(def => {
          const found = parsed.find(p => p.id === def.id);
          return found ? { ...def, items: found.items || [] } : def;
        });
        setCategories(merged);
      } catch (e) { /* ignore */ }
    }
  }, []);

  useEffect(() => {
    const h = e => { if (e.key === "Escape") setLightboxImg(null); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  const activeCat = categories.find(c => c.id === activeCategory) || null;

  // ✅ Click on service card → toggle gallery
  const handleServiceClick = (id) => {
    setActiveCategory(activeCategory === id ? null : id);
    if (activeCategory !== id) {
      setTimeout(() => {
        document.querySelector(".gallery-panel")?.scrollIntoView({
          behavior: "smooth", block: "nearest"
        });
      }, 100);
    }
  };

  return (
    <div className="home">

      {/* ══════════ HERO ══════════ */}
      <section className="hero">
        <div className="hero__decor hero__decor--1" />
        <div className="hero__decor hero__decor--2" />
        <div className="hero__pattern" />

        <div className="hero__container">
          <div className="hero__left">
            <div className="hero__pill">
              <span className="hero__pill-dot" />
              <span>Trusted Since 2001 · Bhopal, M.P.</span>
            </div>

            <h1 className="hero__title">
              Premium Glass Solutions
              <br />
              <span className="hero__title-accent">For Modern Spaces</span>
            </h1>

            <p className="hero__lead">
              Bhopal's most trusted glass contractor — delivering toughened glass,
              slim profiles, railings, shower enclosures, spider glazing & custom
              glass works with precision since 2001.
            </p>

            <div className="hero__cta">
              <a href="tel:+917389404335" className="btn btn--primary">
                <span>Get Free Quote</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <button
                className="btn btn--ghost"
                onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
              >
                Browse Services
              </button>
            </div>

            <div className="hero__trust">
              {["Quality Certified", "500+ Projects", "Free Site Visit"].map(t => (
                <div key={t} className="hero__trust-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero__right">
            <div className="hero__visual">
              <div className="hero__visual-frame">
                <div className="hero__visual-grid">
                  {categories.slice(0, 4).map((s, i) => (
                    <div
                      key={s.name}
                      className="hero__visual-card"
                      style={{ animationDelay: `${0.5 + i * 0.1}s` }}
                    >
                      <span className="hero__visual-icon">{s.icon}</span>
                      <span className="hero__visual-name">{s.name}</span>
                    </div>
                  ))}
                </div>
                <div className="hero__visual-badge">
                  <span className="hero__visual-badge-num">23+</span>
                  <span className="hero__visual-badge-txt">Years</span>
                </div>
              </div>
              <div className="hero__visual-glow" />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ STATS BAR ══════════ */}
      <section className="stats">
        <div className="stats__container">
          {stats.map((s, i) => (
            <StatBox key={s.label} stat={s} index={i} />
          ))}
        </div>
      </section>

      {/* ══════════ FEATURES ══════════ */}
      <section className="features">
        <div className="section-head">
          <span className="section-tag">Why Choose Us</span>
          <h2 className="section-title">
            Built on <span>Trust & Quality</span>
          </h2>
          <p className="section-sub">
            Premium materials, expert craftsmanship, and timely delivery — that's our promise.
          </p>
        </div>

        <div className="features__grid">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="feature-card"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="feature-card__icon">{f.icon}</div>
              <h3 className="feature-card__title">{f.title}</h3>
              <p className="feature-card__desc">{f.desc}</p>
              <div className="feature-card__arrow">→</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ SERVICES (Click to view gallery) ══════════ */}
      <section className="services" id="services">
        <div className="section-head">
          <span className="section-tag">Our Services</span>
          <h2 className="section-title">
            Complete Glass <span>Specializations</span>
          </h2>
          <p className="section-sub">
            Click any service below to view our completed projects and gallery.
          </p>
        </div>

        <div className="services__grid">
          {categories.map((s, i) => (
            <div
              key={s.id}
              className={`service-card ${activeCategory === s.id ? "service-card--active" : ""}`}
              style={{ animationDelay: `${i * 0.08}s`, "--card-color": s.color }}
              onClick={() => handleServiceClick(s.id)}
            >
              <div className="service-card__top">
                <span className="service-card__num">0{i + 1}</span>
                <span className="service-card__icon">{s.icon}</span>
              </div>
              <h3 className="service-card__name">{s.name}</h3>
              <p className="service-card__desc">{s.desc}</p>

              <div className="service-card__footer">
                <span className="service-card__count">
                  {s.items.length} {s.items.length === 1 ? "photo" : "photos"}
                </span>
                <span className="service-card__action">
                  {activeCategory === s.id ? "Hide Gallery ▲" : "View Work →"}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* ✅ Gallery opens BELOW services cards */}
        {activeCat && (
          <div className="gallery-panel">
            <div className="gallery-panel__head">
              <div>
                <h3>{activeCat.name} — Gallery</h3>
                <span>{activeCat.items.length} project{activeCat.items.length !== 1 ? "s" : ""}</span>
              </div>
              <button
                className="gallery-panel__close"
                onClick={() => setActiveCategory(null)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            {activeCat.items.length === 0 ? (
              <div className="gallery-empty">
                <div className="gallery-empty__icon">📷</div>
                <p>No photos uploaded yet</p>
                <span>Project photos coming soon for this category.</span>
              </div>
            ) : (
              <div className="gallery-grid">
                {activeCat.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="gallery-item"
                    style={{ animationDelay: `${idx * 0.05}s` }}
                    onClick={() => setLightboxImg(item)}
                  >
                    <img src={item.url} alt={item.name} loading="lazy" />
                    <div className="gallery-item__overlay">
                      <span>{item.name}</span>
                      <div className="gallery-item__zoom">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* ══════════ MARQUEE ══════════ */}
      <section className="marquee">
        <div className="marquee__inner">
          {Array(2).fill(null).map((_, i) => (
            <div key={i} className="marquee__row">
              {[
                "Premium Quality",
                "23+ Years Experience",
                "500+ Happy Clients",
                "Free Site Visit",
                "Timely Delivery",
                "Custom Solutions",
                "Expert Craftsmanship",
                "Trusted Brand",
              ].map((t, j) => (
                <span key={j} className="marquee__item">
                  <span className="marquee__dot">✦</span>
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section className="cta">
        <div className="cta__container">
          <div className="cta__main">
            <span className="section-tag">Get Started</span>
            <h2 className="cta__title">
              Ready to Transform
              <br />
              <span>Your Space?</span>
            </h2>
            <p className="cta__desc">
              Get a free site visit and detailed quotation from our glass experts.
              Serving Bhopal & Madhya Pradesh.
            </p>
            <div className="cta__btns">
              <a href="tel:+917389404335" className="btn btn--primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.37 1.9.72 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Call Now
              </a>
              <a href="mailto:atharvrajoria908@gmail.com" className="btn btn--ghost">
                Send Email
              </a>
            </div>
          </div>

          <div className="cta__cards">
            {[
              { icon: "📍", label: "Visit", value: "Shop No.1, Starling Enclave, Shahpura, Bhopal" },
              { icon: "📞", label: "Call", value: "+91 73894 04335", href: "tel:+917389404335" },
              { icon: "✉", label: "Email", value: "atharvrajoria908@gmail.com", href: "mailto:atharvrajoria908@gmail.com" },
              { icon: "🕒", label: "Hours", value: "Mon – Sat · 9 AM – 7 PM" },
            ].map(c => (
              <div key={c.label} className="cta-card">
                <div className="cta-card__icon">{c.icon}</div>
                <div className="cta-card__body">
                  <span className="cta-card__lbl">{c.label}</span>
                  {c.href ? (
                    <a href={c.href} className="cta-card__val cta-card__val--link">
                      {c.value}
                    </a>
                  ) : (
                    <p className="cta-card__val">{c.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ LIGHTBOX ══════════ */}
      {lightboxImg && (
        <div className="lightbox" onClick={() => setLightboxImg(null)}>
          <button className="lightbox__close" onClick={() => setLightboxImg(null)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
          <div className="lightbox__body" onClick={e => e.stopPropagation()}>
            <img src={lightboxImg.url} alt={lightboxImg.name} />
            <p className="lightbox__caption">{lightboxImg.name}</p>
          </div>
        </div>
      )}
    </div>
  );
}
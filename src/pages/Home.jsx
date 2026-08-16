import { useMemo, useState } from "react";
import { ReactTyped } from "react-typed";
import { motion } from "framer-motion";
import "../styles/home.css";

const featuredCars = [
  {
    id: 1,
    name: "Aurum GT",
    model: "Grand Tourer",
    price: 228000,
    engine: "V8 Twin Turbo",
    sprint: "3.1s 0-60",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    badge: "Signature",
    description: "A visceral blend of performance, composure, and crafted detail."
  },
  {
    id: 2,
    name: "Velour S",
    model: "Luxury SUV",
    price: 178000,
    engine: "Hybrid V6",
    sprint: "4.2s 0-60",
    image:
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80",
    badge: "Flagship",
    description: "First-class comfort engineered for modern discovery."
  },
  {
    id: 3,
    name: "Noir E",
    model: "Electric Performance",
    price: 164000,
    engine: "Dual Motor AWD",
    sprint: "2.8s 0-60",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
    badge: "Limited",
    description: "Silent power, poised elegance, and a deeply immersive cabin."
  }
];

const showroomOptions = [
  "Exotic coast",
  "Urban skyline",
  "Alpine retreat",
  "Desert dusk"
];

const heritageMoments = [
  "1958 — Founded by master engineers with a vision for precision.",
  "1984 — Launch of the first handcrafted grand tourer.",
  "2009 — Performance innovation won international acclaim.",
  "2024 — New atelier experience redefines the modern luxury showroom."
];

const eventList = [
  {
    date: "SEP 18",
    title: "Private launch evening",
    description: "An intimate unveiling with collector previews and live music."
  },
  {
    date: "OCT 05",
    title: "Concours weekend",
    description: "A curated showcase of rare design and artisanal finishes."
  },
  {
    date: "NOV 14",
    title: "Track day experience",
    description: "A luxury driving session with expert guidance and route planning."
  }
];

const conciergeServices = [
  "24/7 Personal Concierge",
  "At-home test drive delivery",
  "Vehicle delivery & setup",
  "After-sales care & maintenance",
  "Hotel, dining & travel routing"
];

const testimonials = [
  {
    name: "Alicia M.",
    role: "Collector",
    quote:
      "The experience feels more like stepping into a private atelier than a dealership. Every detail is considered."
  },
  {
    name: "Daniel R.",
    role: "Founder",
    quote:
      "From the first conversation to the final delivery, the level of care is exceptional and deeply personal."
  },
  {
    name: "Sofia K.",
    role: "Creative Director",
    quote:
      "It is the rare combination of performance, design, and warm hospitality that makes every visit memorable."
  }
];

function Home() {
  const [selectedView, setSelectedView] = useState("Exotic coast");
  const [vehicle, setVehicle] = useState(featuredCars[0].name);
  const [deposit, setDeposit] = useState(45000);
  const [term, setTerm] = useState(48);
  const [rate, setRate] = useState(4.9);

  const selectedCar = featuredCars.find((car) => car.name === vehicle) || featuredCars[0];

  const financeSummary = useMemo(() => {
    const principal = Math.max(selectedCar.price - deposit, 0);
    const monthlyRate = rate / 100 / 12;
    const payment =
      principal > 0 && monthlyRate > 0
        ? (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -term))
        : principal / term;

    return {
      principal,
      monthly: payment,
      total: payment * term,
      downPaymentPercent: (deposit / selectedCar.price) * 100
    };
  }, [deposit, rate, selectedCar, term]);

  return (
    <div className="luxury-home">
      <section className="hero-section">
        <div className="hero-glow" />
        <div className="hero-sheen" />

        <header className="topbar container">
          <div className="brand-mark">
            <span className="brand-monogram">A</span>
            <div>
              <strong>Aurelian</strong>
              <small>Motors</small>
            </div>
          </div>

          <nav className="main-nav">
            <a href="#collection">Collection</a>
            <a href="#showroom">Showroom</a>
            <a href="#finance">Finance</a>
            <a href="#experience">Events</a>
            <a href="#concierge">Concierge</a>
          </nav>

          <button type="button" className="nav-cta">
            Request a Viewing
          </button>
        </header>

        <div className="hero-content container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-copy"
          >
            <p className="eyebrow">Where excellence meets performance</p>
            <h1>
              Crafted for the<br />
              <span>extraordinary driver.</span>
            </h1>

            <div className="typed-wrap">
              <ReactTyped
                strings={[
                  "Performance reimagined",
                  "Luxury without compromise",
                  "Tomorrow, tailored today"
                ]}
                typeSpeed={55}
                backSpeed={30}
                loop
                className="typed-text"
              />
            </div>

            <p className="hero-lead">
              Discover a collection of exceptional grand tourers, sculpted SUVs, and electrified icons defined by precision engineering and rare elegance.
            </p>

            <div className="hero-actions">
              <button type="button" className="primary-btn">Explore collection</button>
              <button type="button" className="secondary-btn">Book a private tour</button>
            </div>

            <div className="hero-metrics">
              <div>
                <strong>30+</strong>
                <span>Luxury marques</span>
              </div>
              <div>
                <strong>4.9/5</strong>
                <span>Client satisfaction</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>Concierge service</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="hero-visual"
          >
            <div className="car-stage">
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
                alt="Luxury sports car"
              />
            </div>
            <div className="floating-card stats-card">
              <span>Grand Tourer</span>
              <strong>Aurum GT</strong>
              <em>3.1s 0–60 mph</em>
            </div>
            <div className="floating-card spec-card">
              <span>Power</span>
              <strong>620 HP</strong>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="collection" className="collection-section container">
        <div className="section-heading">
          <p className="eyebrow">The collection</p>
          <h2>Signature vehicles for a refined life.</h2>
        </div>

        <div className="featured-grid">
          {featuredCars.map((car) => (
            <motion.article
              key={car.id}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.25 }}
              className="feature-card"
            >
              <div className="feature-image">
                <img src={car.image} alt={car.name} />
                <span>{car.badge}</span>
              </div>
              <div className="feature-body">
                <div className="feature-header">
                  <div>
                    <h3>{car.name}</h3>
                    <p>{car.model}</p>
                  </div>
                  <strong>${car.price.toLocaleString()}</strong>
                </div>

                <div className="feature-specs">
                  <span>{car.engine}</span>
                  <span>{car.sprint}</span>
                </div>

                <p className="feature-copy">{car.description}</p>

                <div className="feature-actions">
                  <button type="button" className="ghost-btn">Explore</button>
                  <button type="button" className="text-btn">Compare</button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="showroom" className="showroom-section">
        <div className="container showroom-wrap">
          <div className="section-heading left">
            <p className="eyebrow">Virtual showroom</p>
            <h2>A digital gallery designed to feel private and personal.</h2>
          </div>

          <div className="showroom-layout">
            <div className="showroom-scene">
              <img
                src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80"
                alt="Luxury showroom scene"
              />
              <div className="scene-overlay">
                {showroomOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={selectedView === option ? "scene-pill active" : "scene-pill"}
                    onClick={() => setSelectedView(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="config-panel">
              <div className="config-header">
                <span>Configure your drive</span>
                <strong>{selectedView}</strong>
              </div>

              <label className="config-label">
                Vehicle selection
                <select value={vehicle} onChange={(event) => setVehicle(event.target.value)}>
                  {featuredCars.map((car) => (
                    <option key={car.id} value={car.name}>
                      {car.name}
                    </option>
                  ))}
                </select>
              </label>

              <div className="swatches">
                <button type="button" className="swatch black active" aria-label="Obsidian black" />
                <button type="button" className="swatch gold" aria-label="Champagne gold" />
                <button type="button" className="swatch burgundy" aria-label="Burgundy" />
                <button type="button" className="swatch silver" aria-label="Silver" />
              </div>

              <div className="tour-row">
                <button type="button" className="primary-btn small">Request live tour</button>
                <button type="button" className="secondary-btn small">360° view</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="finance" className="finance-section container">
        <div className="section-heading">
          <p className="eyebrow">Personalized finance</p>
          <h2>Tailored terms, transparent clarity.</h2>
        </div>

        <div className="finance-layout">
          <div className="finance-card calculator-panel">
            <div className="field-row">
              <label>
                Vehicle
                <select value={vehicle} onChange={(event) => setVehicle(event.target.value)}>
                  {featuredCars.map((car) => (
                    <option key={car.id} value={car.name}>
                      {car.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="slider-label">
              Deposit: ${deposit.toLocaleString()}
              <input
                type="range"
                min="5000"
                max={selectedCar.price * 0.6}
                step="1000"
                value={deposit}
                onChange={(event) => setDeposit(Number(event.target.value))}
              />
            </label>

            <div className="mini-grid">
              <label>
                Term
                <select value={term} onChange={(event) => setTerm(Number(event.target.value))}>
                  {[24, 36, 48, 60].map((option) => (
                    <option key={option} value={option}>
                      {option} months
                    </option>
                  ))}
                </select>
              </label>

              <label>
                APR
                <input
                  type="number"
                  min="1"
                  max="9"
                  step="0.1"
                  value={rate}
                  onChange={(event) => setRate(Number(event.target.value))}
                />
              </label>
            </div>
          </div>

          <div className="finance-card summary-panel">
            <div className="summary-topline">
              <span>Estimated monthly</span>
              <strong>${Math.round(financeSummary.monthly).toLocaleString()}</strong>
            </div>

            <div className="summary-grid">
              <div>
                <span>Vehicle price</span>
                <strong>${selectedCar.price.toLocaleString()}</strong>
              </div>
              <div>
                <span>Deposit</span>
                <strong>{Math.round(financeSummary.downPaymentPercent)}%</strong>
              </div>
              <div>
                <span>Loan value</span>
                <strong>${Math.round(financeSummary.principal).toLocaleString()}</strong>
              </div>
              <div>
                <span>Total payable</span>
                <strong>${Math.round(financeSummary.total).toLocaleString()}</strong>
              </div>
            </div>

            <div className="finance-actions">
              <button type="button" className="primary-btn small">Download quote</button>
              <button type="button" className="secondary-btn small">Speak with finance specialist</button>
            </div>
          </div>
        </div>
      </section>

      <section className="booking-section" id="experience">
        <div className="container booking-layout">
          <div className="booking-copy">
            <p className="eyebrow">VIP test drive</p>
            <h2>Experience the ultimate on your terms.</h2>
            <p>
              Choose your route, your schedule, and the details that matter most. Our concierge team will handle every step.
            </p>

            <div className="route-grid">
              <span>Coastal drive</span>
              <span>City circuit</span>
              <span>Country escape</span>
              <span>Mountain pass</span>
            </div>
          </div>

          <form className="booking-form">
            <div className="form-row two-up">
              <label>
                Title
                <select>
                  <option>Mr.</option>
                  <option>Mrs.</option>
                  <option>Ms.</option>
                  <option>Dr.</option>
                </select>
              </label>
              <label>
                Preferred date
                <input type="date" defaultValue="2026-09-12" />
              </label>
            </div>

            <div className="form-row">
              <label>
                Preferred route
                <select>
                  <option>Coastal luxury loop</option>
                  <option>Metro performance drive</option>
                  <option>Alpine handling route</option>
                </select>
              </label>
            </div>

            <div className="form-row">
              <label>
                Special requests
                <textarea rows="4" defaultValue="Chauffeur, elevated route, quiet cabin preferences." />
              </label>
            </div>

            <button type="submit" className="primary-btn full">Reserve my invitation</button>
          </form>
        </div>
      </section>

      <section className="craftsmanship-section">
        <div className="container craftsmanship-wrap">
          <div className="craft-copy">
            <p className="eyebrow">Craftsmanship & heritage</p>
            <h2>Precision built in the details.</h2>
            <p>
              Our atelier approach blends time-honored skill with cutting-edge technology, creating vehicles that feel deeply personal from the very first touch.
            </p>

            <div className="heritage-list">
              {heritageMoments.map((moment) => (
                <div key={moment} className="heritage-item">
                  <span className="dot" />
                  <p>{moment}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="craft-visual">
            <img
              src="https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80"
              alt="Craftsmanship details"
            />
          </div>
        </div>
      </section>

      <section className="studio-section container">
        <div className="section-heading">
          <p className="eyebrow">Bespoke customization</p>
          <h2>Personalize every surface, every finish, every detail.</h2>
        </div>

        <div className="studio-grid">
          <div className="studio-panel large">
            <div className="studio-image">
              <img
                src="https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1200&q=80"
                alt="Custom luxury vehicle interior"
              />
            </div>
          </div>

          <div className="studio-panel">
            <h3>Exterior palette</h3>
            <div className="swatches large-swatches">
              <button type="button" className="swatch black active" aria-label="Obsidian black" />
              <button type="button" className="swatch gold" aria-label="Champagne gold" />
              <button type="button" className="swatch burgundy" aria-label="Burgundy" />
              <button type="button" className="swatch silver" aria-label="Silver" />
            </div>
            <p>Choose from metallic, matte, and pearl finishes designed for discreet grandeur.</p>
          </div>

          <div className="studio-panel">
            <h3>Interior detail</h3>
            <div className="feature-specs stacked">
              <span>Italian leather</span>
              <span>Carbon weave trim</span>
              <span>Monogramming</span>
            </div>
            <button type="button" className="primary-btn small">Consult a designer</button>
          </div>
        </div>
      </section>

      <section className="events-section container">
        <div className="section-heading">
          <p className="eyebrow">Exclusive events</p>
          <h2>Moments crafted for collectors and connoisseurs.</h2>
        </div>

        <div className="event-grid">
          {eventList.map((event) => (
            <article key={event.title} className="event-card">
              <span className="event-date">{event.date}</span>
              <h3>{event.title}</h3>
              <p>{event.description}</p>
              <button type="button" className="text-btn">Request invitation</button>
            </article>
          ))}
        </div>
      </section>

      <section id="concierge" className="concierge-section container">
        <div className="section-heading">
          <p className="eyebrow">Concierge services</p>
          <h2>White-glove support throughout your ownership journey.</h2>
        </div>

        <div className="concierge-grid">
          <div className="concierge-profile">
            <img
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80"
              alt="Luxury concierge"
            />
            <div>
              <strong>Amelia Vale</strong>
              <span>Personal concierge</span>
            </div>
          </div>

          <div className="service-list">
            {conciergeServices.map((service) => (
              <div key={service} className="service-item">
                <span className="service-mark">✦</span>
                <p>{service}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Client testimonials</p>
            <h2>The voice of luxury.</h2>
          </div>

          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <article key={item.name} className="quote-card">
                <p>“{item.quote}”</p>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band container">
        <div>
          <p className="eyebrow">Aurelian Motors</p>
          <h2>Begin your next extraordinary chapter.</h2>
        </div>
        <button type="button" className="primary-btn">Book a private appointment</button>
      </section>
    </div>
  );
}

export default Home;
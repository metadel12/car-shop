import React, { useState, useEffect } from "react";
import "../styles/about.css";

const heroSlides = [
  {
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
    label: "Morning coffee",
    size: "large",
    note: "Everyone arrives with stories and snacks."
  },
  {
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    label: "Creative sprint",
    size: "tall",
    note: "Ideas are sketched, tested, and challenged."
  },
  {
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    label: "Team huddle",
    size: "wide",
    note: "Big thinking happens where the whiteboard is full."
  },
  {
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    label: "Launch energy",
    size: "square",
    note: "We celebrate the messy middle and the final win."
  }
];

const dayInLife = [
  {
    title: "Morning spark",
    time: "08:30",
    description: "Coffee, quick check-ins, and a half-finished idea board.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Whiteboard chaos",
    time: "10:40",
    description: "Wired ideas, messy markers, and the best kind of disagreement.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Hands-on craft",
    time: "13:15",
    description: "Making, testing, adjusting, and getting our hands dirty.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Lunch table",
    time: "14:45",
    description: "Stories, jokes, and the real work of collaboration.",
    image:
      "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Wrap-up glow",
    time: "17:30",
    description: "A quick reflection on what landed and what we want to improve.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80"
  }
];

const workspaceSpots = [
  {
    name: "Welcome desk",
    x: "26%",
    y: "34%",
    summary: "A warm first hello and a quick orientation into the culture.",
    detail: "Every visitor gets a story, a smile, and a sense of where the energy comes from.",
    fact: "We keep a rotating display of favorite work-in-progress moments here."
  },
  {
    name: "Creative studio",
    x: "48%",
    y: "20%",
    summary: "Sketchbooks, tablets, and messy inspiration pinned everywhere.",
    detail: "This is where decisions start as mood boards, notes, and rough visuals collide.",
    fact: "The wall changes every sprint to reflect what matters most right now."
  },
  {
    name: "Brainstorm room",
    x: "62%",
    y: "46%",
    summary: "Whiteboards fill with labels, arrows, and the occasional smart mistake.",
    detail: "Audio, visuals, and handwritten ideas become a shared language for the team.",
    fact: "We call our best sessions 'happy chaos.'"
  },
  {
    name: "Break corner",
    x: "76%",
    y: "33%",
    summary: "A landing pad for snacks, jokes, and the best conversations.",
    detail: "This is where side ideas become collaborations and casual moments turn into breakthroughs.",
    fact: "The coffee machine has been the source of at least three major pivots."
  },
  {
    name: "Workshop floor",
    x: "58%",
    y: "74%",
    summary: "The noise, the motion, and the actual making of the work.",
    detail: "This is the room where prototypes are touched, adjusted, and pushed toward reality.",
    fact: "The team treats every mistake as an ingredient, not a failure."
  }
];

const makingOf = [
  {
    label: "Sketches to final design",
    before:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    after:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
    quote: "We startup with rough lines, then let the work find its voice."
  },
  {
    label: "Mood board to launch",
    before:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    after:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    quote: "The strongest direction often starts as a collage of references and feelings."
  }
];

const workflowSteps = [
  {
    step: "01",
    title: "Discover",
    tag: "Research & ideation",
    time: "1–2 weeks",
    q: "We listen, map needs, and look for the underlying story before we build anything."
  },
  {
    step: "02",
    title: "Define",
    tag: "Strategy & planning",
    time: "1 week",
    q: "We narrow the shape, set goals, and build a plan that keeps the team aligned."
  },
  {
    step: "03",
    title: "Design",
    tag: "Creative development",
    time: "2–3 weeks",
    q: "Mood boards, visuals, and prototype moments help us refine the concept."
  },
  {
    step: "04",
    title: "Develop",
    tag: "Build & iterate",
    time: "3–5 weeks",
    q: "We test the work in real conditions, adjust fast, and keep the momentum high."
  },
  {
    step: "05",
    title: "Deliver",
    tag: "Launch & learn",
    time: "1 week",
    q: "We launch, listen closely, and let the final version grow with real feedback."
  }
];

const collaborationMoments = [
  { title: "Idea board", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80" },
  { title: "Creative pairings", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80" },
  { title: "Team win", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80" }
];

const testimonials = [
  {
    quote: "The best part of my day is the hour when everyone brings half-formed ideas and suddenly the project starts to breathe.",
    name: "Tara",
    role: "Design lead"
  },
  {
    quote: "We are not polished on purpose. We are honest, curious, and that makes the work feel alive.",
    name: "Mika",
    role: "Producer"
  },
  {
    quote: "The culture is built in small moments: jokes in the hall, quick feedback loops, and people helping each other without ego.",
    name: "Jules",
    role: "Operations"
  }
];

const galleryItems = [
  { image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80", category: "team", title: "Studio check-in" },
  { image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80", category: "process", title: "Brainstorm board" },
  { image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80", category: "workspace", title: "Workshop flow" },
  { image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80", category: "team", title: "Creative sprint" },
  { image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80", category: "process", title: "Launch day" },
  { image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=900&q=80", category: "workspace", title: "Lunch break" }
];

const cultureUpdates = [
  { label: "Team celebration", time: "2m ago", text: "The latest prototype finally made everyone cheer." },
  { label: "Snack table", time: "14m ago", text: "Thursday’s tasting board is officially the best in the office." },
  { label: "Client notes", time: "1h ago", text: "One of our first round reviews turned into an instant idea sprint." }
];

const journalPosts = [
  { title: "What the whiteboard taught us this week", category: "process" },
  { title: "Five rituals that keep our team honest", category: "culture" },
  { title: "A slow morning, a strong launch", category: "story" }
];

function About() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedSpot, setSelectedSpot] = useState(workspaceSpots[0]);
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedGallery, setSelectedGallery] = useState(null);
  const [beforeAfterValue, setBeforeAfterValue] = useState(58);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  const filteredGallery =
    selectedFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedFilter);

  return (
    <div className={`about-page ${isVisible ? "visible" : ""}`}>
      <section className="about-hero">
        <div className="hero-mosaic">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.label}
              className={`mosaic-piece ${slide.size} ${index === activeSlide ? "active" : ""}`}
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="mosaic-overlay">
                <span>{slide.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="hero-floating-card">
          <p className="eyebrow">Behind the scenes</p>
          <h1>
            Where <span>Magic Happens</span>
          </h1>
          <p className="hero-copy">
            A real look at the people, ideas, and small rituals behind the work we make.
          </p>
          <div className="hero-actions">
            <button type="button" className="primary-button">
              Scroll to Explore
            </button>
            <button type="button" className="ghost-button">
              Watch the story
            </button>
          </div>
        </div>

        <button
          type="button"
          className="scroll-cue"
          onClick={() =>
            document.getElementById("story-grid")?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <span>Scroll to Explore</span>
          <span className="arrow">↘</span>
        </button>
      </section>

      <section id="story-grid" className="story-section">
        <div className="heading-block">
          <p className="eyebrow">Day in the life</p>
          <h2>We work in motion, not in perfect moments.</h2>
        </div>

        <div className="video-grid">
          {dayInLife.map((item, index) => (
            <article key={item.title} className={`story-card ${index % 2 === 0 ? "tall" : ""}`}>
              <div className="story-media" style={{ backgroundImage: `url(${item.image})` }}>
                <button type="button" className="play-button">
                  ▶
                </button>
                <span className="story-time">{item.time}</span>
              </div>
              <div className="story-copy">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="workspace-section">
        <div className="heading-block narrow">
          <p className="eyebrow">Workspace tour</p>
          <h2>Every corner holds a different kind of energy.</h2>
        </div>

        <div className="workspace-layout">
          <div className="workspace-visual">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80"
              alt="Creative office workspace"
            />
            {workspaceSpots.map((spot) => (
              <button
                key={spot.name}
                type="button"
                className={`spot ${selectedSpot.name === spot.name ? "active" : ""}`}
                style={{ left: spot.x, top: spot.y }}
                onMouseEnter={() => setSelectedSpot(spot)}
                onFocus={() => setSelectedSpot(spot)}
                onClick={() => setSelectedSpot(spot)}
                aria-label={spot.name}
              />
            ))}
          </div>

          <div className="spot-card-box">
            <p className="eyebrow">Selected space</p>
            <h3>{selectedSpot.name}</h3>
            <p>{selectedSpot.summary}</p>
            <div className="spot-meta">
              <strong>What it feels like</strong>
              <span>{selectedSpot.detail}</span>
            </div>
            <div className="spot-meta">
              <strong>Fun fact</strong>
              <span>{selectedSpot.fact}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="making-section">
        <div className="heading-block">
          <p className="eyebrow">The making of</p>
          <h2>From the first sketch to the final reveal.</h2>
        </div>

        <div className="making-slider-wrap">
          {makingOf.map((item) => (
            <div key={item.label} className="making-card">
              <div className="slider-title-row">
                <h3>{item.label}</h3>
                <span>Story behind</span>
              </div>

              <div className="before-after">
                <div className="before-layer" style={{ width: `${beforeAfterValue}%` }}>
                  <img src={item.after} alt={`${item.label} final`} />
                </div>
                <img src={item.before} alt={`${item.label} initial`} className="before-base" />
                <div className="divider" style={{ left: `${beforeAfterValue}%` }}>
                  <span>↔</span>
                </div>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                value={beforeAfterValue}
                onChange={(event) => setBeforeAfterValue(Number(event.target.value))}
                aria-label="Before after reveal"
              />

              <p className="quote-line">“{item.quote}”</p>
            </div>
          ))}
        </div>
      </section>

      <section className="workflow-section">
        <div className="heading-block narrow">
          <p className="eyebrow">Our workflow</p>
          <h2>Simple steps. Real thinking. Honest work.</h2>
        </div>

        <div className="timeline">
          {workflowSteps.map((step) => (
            <article key={step.step} className="timeline-card">
              <div className="timeline-number">{step.step}</div>
              <div className="timeline-content">
                <div className="timeline-topline">
                  <h3>{step.title}</h3>
                  <span>{step.tag}</span>
                </div>
                <p>{step.q}</p>
                <div className="timeline-meta">
                  <strong>{step.time}</strong>
                  <span>Design, strategy, launch</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="collaboration-section">
        <div className="heading-block">
          <p className="eyebrow">Collaboration in action</p>
          <h2>Great work happens in conversation, not isolation.</h2>
        </div>

        <div className="collaboration-layout">
          <div className="collab-grid">
            {collaborationMoments.map((item) => (
              <div key={item.title} className="collab-card">
                <img src={item.image} alt={item.title} />
                <span>{item.title}</span>
              </div>
            ))}
          </div>

          <div className="quote-panel">
            <p className="eyebrow">Featured story</p>
            <h3>“The work gets better when everyone has a voice.”</h3>
            <p>
              We build around honest feedback, messy drafts, and the kind of creative friction that produces better ideas.
            </p>
            <div className="mini-roles">
              <span>Design</span>
              <span>Strategy</span>
              <span>Production</span>
              <span>Marketing</span>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="heading-block narrow">
          <p className="eyebrow">Team voices</p>
          <h2>What people actually say when the cameras are down.</h2>
        </div>

        <div className="testimonial-wrap">
          {testimonials.map((card) => (
            <article key={card.name} className="polaroid-card">
              <div className="polaroid-image" />
              <p>“{card.quote}”</p>
              <div className="polaroid-meta">
                <strong>{card.name}</strong>
                <span>{card.role}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="gallery-section">
        <div className="heading-block">
          <p className="eyebrow">Process gallery</p>
          <h2>Then, now, and everything in between.</h2>
        </div>

        <div className="filter-row">
          {['all', 'team', 'process', 'workspace'].map((filter) => (
            <button
              key={filter}
              type="button"
              className={selectedFilter === filter ? "filter-btn active" : "filter-btn"}
              onClick={() => setSelectedFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredGallery.map((item) => (
            <button
              key={item.title}
              type="button"
              className="gallery-item"
              onClick={() => setSelectedGallery(item)}
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <span>{item.title}</span>
            </button>
          ))}
        </div>
      </section>

      {selectedGallery && (
        <div className="lightbox" onClick={() => setSelectedGallery(null)}>
          <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
            <img src={selectedGallery.image} alt={selectedGallery.title} />
            <div className="lightbox-copy">
              <p className="eyebrow">Gallery detail</p>
              <h3>{selectedGallery.title}</h3>
              <p>Captured in the middle of the process—before it was polished, before it was shared.</p>
            </div>
          </div>
        </div>
      )}

      <section className="culture-section">
        <div className="heading-block narrow">
          <p className="eyebrow">Culture in action</p>
          <h2>Real updates from the room where the work happens.</h2>
        </div>

        <div className="culture-layout">
          <div className="social-feed">
            {cultureUpdates.map((item) => (
              <article key={item.time} className="feed-card">
                <div className="feed-topline">
                  <span>{item.label}</span>
                  <time>{item.time}</time>
                </div>
                <p>{item.text}</p>
                <div className="feed-actions">
                  <span>♡ 42</span>
                  <span>💬 8</span>
                  <span>↗ Share</span>
                </div>
              </article>
            ))}
          </div>

          <div className="journal-panel">
            <p className="eyebrow">Behind the scenes journal</p>
            {journalPosts.map((post) => (
              <div key={post.title} className="journal-item">
                <span>{post.category}</span>
                <h3>{post.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="newsletter-section">
        <div className="newsletter-copy">
          <p className="eyebrow">Join the journey</p>
          <h2>Get the inside scoop.</h2>
          <p>
            Early access to project updates, team stories, and the moments that happen before the final reveal.
          </p>
        </div>

        <form className="newsletter-form">
          <label htmlFor="email" className="sr-only">
            Email address
          </label>
          <input id="email" type="email" placeholder="Your email" />
          <button type="submit">Sign up</button>
        </form>
      </section>
    </div>
  );
}

export default About;
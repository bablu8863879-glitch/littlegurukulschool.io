const programs = [
  {
    title: "Play Group",
    age: "Ages 2 – 3",
    focus: "Curiosity, social play, sensory corners",
  },
  {
    title: "Nursery",
    age: "Ages 3 – 4",
    focus: "Early literacy, color & shape discovery",
  },
  {
    title: "Kindergarten (KG1)",
    age: "Ages 4 – 5",
    focus: "Phonics, story time, number sense",
  },
  {
    title: "Class 1",
    age: "Ages 5 – 6",
    focus: "Reading fluency, creative math, projects",
  },
];

const highlights = [
  {
    title: "Warm, safe campus",
    desc: "CCTV-enabled, child-safe furniture, airy classrooms filled with natural light.",
  },
  {
    title: "Playful learning",
    desc: "Circle time, rhyme & rhythm, messy art, sand & water play to build confidence.",
  },
  {
    title: "Caring mentors",
    desc: "Low student-teacher ratio, gentle guidance, regular parent connects.",
  },
  {
    title: "Daily rhythm",
    desc: "Arrival greetings → Circle time → Learning centers → Outdoor play → Story & snack.",
  },
];

const importantDates = [
  {
    label: "Re-admission begins",
    date: "9th February 2026",
    detail: "Secure your child’s seat early for the new session.",
  },
  {
    label: "School hours",
    date: "Mon – Fri, 8:00 AM – 1:00 PM",
    detail: "Flexible dispersal for Play Group & Nursery.",
  },
  {
    label: "Campus tours",
    date: "All weekdays",
    detail: "Book a visit to meet teachers and see the learning corners.",
  },
];

const dailyRhythm = [
  "Warm greetings & settling time",
  "Circle time with songs & calendar",
  "Learning centers: literacy, numeracy, art",
  "Snack break & story corner",
  "Outdoor play & movement",
  "Wrap-up hugs and home time",
];

export function App() {
  return (
    <div className="page">
      <div className="ambient ambient-1" />
      <div className="ambient ambient-2" />
      <div className="ambient ambient-3" />

      <main className="shell">
        <header className="card hero">
          <div className="hero__top">
            <div className="brand">
              <div className="brand__mark">LG</div>
              <div>
                <p className="eyebrow">Little Gurukul School</p>
                <h1 className="title">Kinder steps with big dreams</h1>
              </div>
            </div>
            <a href="#contact" className="btn btn--dark">
              Admission Enquiry
            </a>
          </div>

          <div className="hero__grid">
            <div className="hero__text">
              <span className="pill pill--soft">Play Group to Class 1</span>
              <h2>A joyful kindergarten where stories, colors, and numbers bloom every day.</h2>
              <p>
                Little Gurukul is a warm neighborhood school that blends playful discovery with gentle structure.
                We welcome young learners from Play Group through Class 1.
              </p>
              <div className="hero__actions">
                <a href="#fee" className="btn btn--primary">See fee & dates</a>
                <a href="#programs" className="btn btn--ghost">Explore programs</a>
              </div>
            </div>

            <div className="hero__feature">
              <div className="mini-card">
                <div className="mini-card__header">
                  <div className="icon-bubble">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M4 10c5-2.5 11-2.5 16 0" />
                      <path d="M4 14c5-2.5 11-2.5 16 0" />
                      <path d="M12 4v16" />
                    </svg>
                  </div>
                  <div>
                    <p className="eyebrow">Early years promise</p>
                    <h3>Safe, happy beginnings</h3>
                  </div>
                </div>
                <p className="muted">
                  Cozy reading corners, playful labs, and sunlit activity rooms to help every child feel at home.
                </p>
                <div className="feature-stats">
                  <div>
                    <p className="stat">Low ratios</p>
                    <p className="muted">More care per child</p>
                  </div>
                  <div>
                    <p className="stat">Creative play</p>
                    <p className="muted">Music, art, movement</p>
                  </div>
                  <div>
                    <p className="stat">Parent connect</p>
                    <p className="muted">Monthly updates</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section id="fee" className="grid two-col">
          <div className="card">
            <div className="section-top">
              <div>
                <p className="eyebrow">One simple fee</p>
                <h3>Fee structure for all classes</h3>
              </div>
              <div className="pill pill--dark">₹8,500</div>
            </div>
            <p className="muted">
              The annual fee is ₹8,500 for Play Group, Nursery, Kindergarten (KG1), and Class 1. No hidden surprises—just a clear, family-friendly commitment.
            </p>
            <div className="tags">
              {['Learning kits', 'Activity resources', 'Safe & caring campus'].map((item) => (
                <span key={item} className="tag">{item}</span>
              ))}
            </div>
            <div className="badges">
              <span className="pill pill--success">✓ Re-admission starts 9th Feb 2026</span>
              <span className="pill pill--warm">✓ Seats open: Play Group → Class 1</span>
            </div>
          </div>

          <div className="card">
            <div className="section-top">
              <div className="icon-bubble icon-bubble--sky">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 19.5V4.5a1 1 0 011.447-.894l12 7a1 1 0 010 1.788l-12 7A1 1 0 014 19.5z" />
                </svg>
              </div>
              <div>
                <p className="eyebrow">Important dates</p>
                <h3>Plan ahead with ease</h3>
              </div>
            </div>
            <div className="list">
              {importantDates.map((item) => (
                <div key={item.label} className="list__item">
                  <div className="dot" />
                  <div>
                    <p className="list__title">{item.label}</p>
                    <p className="list__date">{item.date}</p>
                    <p className="muted">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="programs" className="section">
          <div className="section-top">
            <h3>Programs at Little Gurukul</h3>
            <span className="pill pill--dark">Play Group → Class 1</span>
          </div>
          <div className="grid four-col">
            {programs.map((program) => (
              <div key={program.title} className="card card--hover">
                <span className="pill pill--soft">₹8,500 fee</span>
                <h4>{program.title}</h4>
                <p className="list__date">{program.age}</p>
                <p className="muted">{program.focus}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid two-col">
          <div className="card">
            <h3>Why families love Little Gurukul</h3>
            <p className="muted">
              A gentle, child-first approach that lets curiosity, kindness, and confidence grow together.
            </p>
            <div className="grid two-col features">
              {highlights.map((item) => (
                <div key={item.title} className="feature">
                  <p className="list__title">{item.title}</p>
                  <p className="muted">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card card--dark">
            <p className="eyebrow eyebrow--light">Daily rhythm</p>
            <h3>A cozy day at Little Gurukul</h3>
            <ul className="steps">
              {dailyRhythm.map((step, idx) => (
                <li key={step}>
                  <span className="step-number">{idx + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="grid two-col">
          <div className="card">
            <h3>Visit & connect</h3>
            <p className="muted">Schedule a tour to see our reading nooks, pretend-play corners, and outdoor play zone.</p>
            <div className="grid two-col contact-grid">
              <div className="info-box">
                <p className="list__title">Address</p>
                <p>Sunrise Lane, Near Community Park</p>
                <p>Little Gurukul School Campus</p>
              </div>
              <div className="info-box">
                <p className="list__title">Timings</p>
                <p>Mon – Fri: 8:00 AM – 1:00 PM</p>
                <p>Sat: Campus visits by appointment</p>
              </div>
              <div className="info-box">
                <p className="list__title">Contact</p>
                <p>+91 98765 43210</p>
                <p>hello@littlegurukul.edu</p>
              </div>
              <div className="info-box">
                <p className="list__title">Admissions</p>
                <p>Re-admission begins 9th Feb 2026</p>
                <p>Fee: ₹8,500 (all classes)</p>
              </div>
            </div>
          </div>

          <div className="card">
            <h3>Quick enquiry note</h3>
            <p className="muted">Share your child’s class and a preferred visit time—we’ll call you back.</p>
            <form className="form">
              <label>
                <span>Parent / Guardian name</span>
                <input placeholder="Your name" type="text" />
              </label>
              <div className="grid two-col">
                <label>
                  <span>Child's class</span>
                  <select>
                    <option>Play Group</option>
                    <option>Nursery</option>
                    <option>Kindergarten (KG1)</option>
                    <option>Class 1</option>
                  </select>
                </label>
                <label>
                  <span>Phone number</span>
                  <input placeholder="+91" type="tel" />
                </label>
              </div>
              <label>
                <span>Preferred visit date</span>
                <input type="date" />
              </label>
              <button type="button" className="btn btn--primary">Send enquiry</button>
              <p className="tiny">We respond within one school day. Admissions fee: ₹8,500 for all classes; re-admission begins 9th February 2026.</p>
            </form>
          </div>
        </section>

        <section className="card">
          <div className="section-top">
            <div>
              <p className="eyebrow">Run anywhere</p>
              <h3>Simple steps (local or GitHub Pages)</h3>
            </div>
            <span className="pill pill--soft">Static-ready bundle</span>
          </div>
          <div className="grid two-col hosting-grid">
            <div className="info-box">
              <p className="list__title">Open locally (quick)</p>
              <ol className="ol">
                <li>Download or clone this folder.</li>
                <li>Install once: <code>npm install</code>.</li>
                <li>Build: <code>npm run build</code> (creates <code>dist/</code>).</li>
                <li>Open <code>dist/index.html</code> in any browser.</li>
              </ol>
            </div>
            <div className="info-box">
              <p className="list__title">GitHub Pages</p>
              <ol className="ol">
                <li>Push this repo to GitHub.</li>
                <li>Run <code>npm run build</code>; commit the <code>dist</code> output.</li>
                <li>In GitHub → Settings → Pages: pick <code>dist</code> (Deploy from branch).</li>
                <li>Wait a minute; your live link will be ready to share.</li>
              </ol>
            </div>
          </div>
          <p className="tiny muted">Built with plain HTML, CSS, and JavaScript bundle—no backend needed. You can host these static files on any server or open them directly.</p>
        </section>

        <footer className="card footer">
          <div>
            <p className="list__title">Little Gurukul School</p>
            <p className="muted">Play Group to Class 1 · Joyful, caring, and clear about fees.</p>
          </div>
          <div className="footer__badges">
            <span className="pill pill--dark">Fee: ₹8,500</span>
            <span className="pill pill--soft">Re-admission: 9 Feb 2026</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

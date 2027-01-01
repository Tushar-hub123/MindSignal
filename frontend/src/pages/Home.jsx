import { Link } from "react-router-dom";
import "./Home.css";

const HABITS = [
  {
    tone: "blue",
    name: "Sleep",
    text: "How much rest you get shapes your mood, focus and energy the next day.",
    question: "Do you wake up feeling rested?",
  },
  {
    tone: "yellow",
    name: "Study habits",
    text: "Long hours and deadlines can build pressure, especially without breaks.",
    question: "When did you last take a real break?",
  },
  {
    tone: "green",
    name: "Physical activity",
    text: "Moving your body is linked with lower stress and a steadier mood.",
    question: "How often do you move in a week?",
  },
  {
    tone: "pink",
    name: "Screen time",
    text: "Time on screens can eat into sleep, exercise and time with people.",
    question: "Is your phone the last thing you see at night?",
  },
];

const STEPS = [
  { title: "Answer the questions", text: "Tell us about 12 personal factors, including your daily habits." },
  { title: "Get your prediction", text: "Our AI model estimates your mental wellbeing score from your answers." },
  { title: "Reflect on your habits", text: "Use the score as a starting point to think about what you might change." },
];

const FAQS = [
  {
    q: "Is this a medical diagnosis?",
    a: "No. MindSignal is for awareness only. A doctor or mental health professional is the right person to diagnose or treat a condition.",
  },
  {
    q: "What does the score mean?",
    a: "It is an AI model's estimate based on the answers you give. It can be wrong, and it can't see everything that is going on in your life.",
  },
  {
    q: "What if my score worries me?",
    a: "Talk to someone you trust or a mental health professional. You don't need a score to ask for help.",
  },
];

// Layered "signal" waves used as the hero and closing artwork.
function Waves() {
  return (
    <svg className="waves" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
      <path className="wave w1" d="M0 110 C240 10 480 10 720 100 S1200 200 1440 80 V220 H0Z" />
      <path className="wave w2" d="M0 150 C240 80 480 220 720 150 S1200 60 1440 140 V220 H0Z" />
      <path className="wave w3" d="M0 190 C240 140 480 150 720 190 S1200 210 1440 170 V220 H0Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="home">
      <header className="top">
        <nav className="home-nav">
          <span className="brand">MindSignal</span>
          <div className="nav-links">
            <a href="#habits">What we look at</a>
            <a href="#how">How it works</a>
            <a href="#faq">Questions</a>
          </div>
          <Link to="/predict" className="button small">Get started</Link>
        </nav>

        <div className="hero">
          <h1>Your habits are sending signals.</h1>
          <p>
            Discover how your sleep, study habits, physical activity and
            screen time relate to your mental wellbeing.
          </p>
          <Link to="/predict" className="button">Check my score</Link>
          <small>Not a medical diagnosis.</small>
        </div>
        <Waves />
      </header>

      <main>
        <section id="habits" className="section">
          <h2>Four parts of your day worth noticing</h2>
          <div className="habits">
            {HABITS.map((h) => (
              <article key={h.name} className={`habit ${h.tone}`}>
                <h3>{h.name}</h3>
                <p>{h.text}</p>
                <strong>{h.question}</strong>
              </article>
            ))}
          </div>
        </section>

        <section id="how" className="band">
          <div className="section">
            <h2>How it works</h2>
            <ol className="steps">
              {STEPS.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className="section faq">
          <h2>Questions you might have</h2>
          <div>
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
            <p className="support">
              Struggling right now? In India, you can call Tele-MANAS free on{" "}
              <a href="tel:14416">14416</a>.
            </p>
          </div>
        </section>

        <section className="closing">
          <h2>Take a moment to check in with yourself.</h2>
          <Link to="/predict" className="button">Check my score</Link>
          <Waves />
        </section>
      </main>

      <footer className="home-footer">
        <span>MindSignal © {new Date().getFullYear()}</span>
        <span>Awareness starts with understanding.</span>
        <span>Not a medical diagnosis.</span>
      </footer>
    </div>
  );
}
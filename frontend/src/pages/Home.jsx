import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <header className="site-header home-header">
        <a className="brand-mark" href="/" aria-label="HireSense AI home">
          HIRE<span>SENSE</span><b>AI</b>
        </a>
      </header>

      <main className="home-main">
        <div className="hero-kicker">
          <span className="kicker-rule" />
          THE NEXT CHAPTER STARTS HERE
        </div>
        <section className="hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title">
              A better resume
              <br />
              <em>opens doors.</em>
            </h1>
            <p className="hero-text">
              A thoughtful second look at your experience. Find the skills that
              matter, strengthen your story, and meet the role halfway.
            </p>
            <button className="bubble-btn" onClick={() => navigate("/upload")}>
              Start your review <span aria-hidden="true">↗</span>
            </button>
            <div className="hero-footnote">
              <span>01 — YOUR RESUME</span>
              <span>02 — THE ROLE</span>
              <span>03 — A CLEARER MATCH</span>
            </div>
          </div>

          <aside className="review-ticket" aria-label="How the review works">
            <div className="ticket-topline">
              <span>THE CANDIDATE FILE</span>
              <span>NO. 001</span>
            </div>
            <div className="ticket-title">
              <span className="ticket-index">A / I</span>
              <h2>Three steps<br />to a sharper story.</h2>
            </div>
            <ol className="ticket-steps">
              <li><span>01</span><div><strong>Bring your experience</strong><small>Upload a resume, PDF or DOCX.</small></div></li>
              <li><span>02</span><div><strong>Choose the opportunity</strong><small>Add a job description or paste it in.</small></div></li>
              <li><span>03</span><div><strong>See where you stand</strong><small>Get a focused, practical review.</small></div></li>
            </ol>
            <div className="ticket-stamp">MADE FOR<br />YOUR NEXT MOVE</div>
            <div className="ticket-footer">GOOD WORK DESERVES TO BE SEEN.</div>
          </aside>
        </section>
      </main>

      <footer className="home-footer">
        <span>HIRESENSE AI</span>
        <span>MAKE YOUR EXPERIENCE COUNT.</span>
      </footer>
    </div>
  );
}

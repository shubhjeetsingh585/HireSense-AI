import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function Upload() {
  const [resume, setResume] = useState(null);
  const [jdFile, setJdFile] = useState(null);
  const [jdText, setJdText] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async () => {
    if (!resume) {
      alert("Upload resume");
      return;
    }
    if (!jdFile && !jdText.trim()) {
      alert("Upload JD or paste text");
      return;
    }
    const formData = new FormData();
    formData.append("resume", resume);
    if (jdFile) {
      formData.append("jd_file", jdFile);
    } else {
      formData.append("job_description", jdText);
    }
    formData.append("include_charts", "false");
    try {
      setLoading(true);
      const res = await fetch("http://127.0.0.1:8000/analyze/", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      navigate("/results", { state: data });
    } catch (err) {
      alert("Error");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="upload-page">
      <header className="site-header">
        <a className="brand-mark" href="/" aria-label="HireSense AI home">
          HIRE<span>SENSE</span><b>AI</b>
        </a>
        <p className="header-edition">CANDIDATE INTAKE <span>/</span> 01 OF 02</p>
      </header>

      <main className="upload-layout">
        <section className="upload-intro">
          <div className="hero-kicker"><span className="kicker-rule" />FIRST, THE DETAILS</div>
          <h1 className="upload-title">Let’s put your<br /><em>best foot forward.</em></h1>
          <p>Bring your resume and the role you have in mind. We’ll take it from there.</p>
          <div className="upload-note">
            <span className="note-mark">i</span>
            <span>Your materials help us prepare a focused match report.</span>
          </div>
        </section>

        <section className="upload-card" aria-labelledby="upload-form-title">
          <div className="form-topline">
            <span>REVIEW INTAKE FORM</span>
            <span>HS — 01</span>
          </div>
          <h2 id="upload-form-title">Start with your materials</h2>
          <label htmlFor="resume-file">Your resume <span>PDF or DOCX</span></label>
          <input id="resume-file" type="file" onChange={(e) => setResume(e.target.files[0])} />

          <label htmlFor="jd-file">Job description <span>OPTIONAL FILE</span></label>
          <input id="jd-file" type="file" onChange={(e) => setJdFile(e.target.files[0])} />

          <div className="option-divider"><span>OR PASTE THE DESCRIPTION</span></div>
          <textarea
            placeholder="Paste the job description here..."
            rows="5"
            onChange={(e) => setJdText(e.target.value)}
          />
          <button onClick={handleSubmit} className="upload-btn">
            {loading ? "Preparing your review..." : "Analyze my resume"}
            {!loading && <span aria-hidden="true">↗</span>}
          </button>
          <p className="form-footnote">A little preparation goes a long way.</p>
        </section>
      </main>
    </div>
  );
}
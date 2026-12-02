import { useLocation } from "react-router-dom";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);
export default function Results() {

const location = useLocation();
const data = location.state;
if (!data) return <h2>No data available</h2>;
const matched = data.matched_skills || [];
const missing = data.missing_skills || [];
const resumeSkills = (data.resume_skills || []);
const jdSkills = (data.jd_keywords || []);
 return (
  <div className="results-page">
    <header className="site-header">
      <a className="brand-mark" href="/" aria-label="HireSense AI home">
        HIRE<span>SENSE</span><b>AI</b>
      </a>
      <p className="header-edition">YOUR CANDIDATE REPORT <span>/</span> HS — 01</p>
    </header>
    <main className="results-main">
    <div className="results-heading">
      <div className="hero-kicker"><span className="kicker-rule" />THE REVIEW IS IN</div>
      <h1 className="results-title">Your next move,<br /><em>in better focus.</em></h1>
      <p>A practical snapshot of your fit, your strengths, and the details worth improving.</p>
    </div>
    {/* ATS Score */}
    <div className="card score-card">
      <span className="card-eyebrow">YOUR MATCH SCORE</span>
      <h2>{data.ats_score_after}<span> / 100</span></h2>
      <p>After tailoring your resume to this opportunity</p>
    </div>
    {/* Bar Chart */}
    <div className="card chart-card">
      <Bar
        data={{
          labels: ["Before", "After"],
          datasets: [{
            label: "ATS Score",
            data: [
              data.ats_score_before,
              data.ats_score_after
            ],
            backgroundColor: ["#FF9800", "#2196F3"],
          }]
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true,
              max: 100
            }
          }
        }}
      />
    </div>
    {/* Skills */}
    <div className="grid-2">
      <div className="card">
        <h3 className="matched-title">Matched Skills</h3>
        <ul>
          {matched.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </div>
      <div className="card">
        <h3 className="missing-title">Skills to develop</h3>
        <ul>
          {missing.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </div>
    </div>
    {/* Pie Chart */}
    <div className="card chart-card">
         <h3>Skill Match</h3>
        <div className="chart-center">
      <Pie
        data={{
          labels: ["Matched", "Missing"],
          datasets: [{
            data: [matched.length, missing.length],
            backgroundColor: ["#4CAF50", "#F44336"],
          }]
        }}
      />
      </div>
    </div>
    {/* Resume vs JD */}
    <div className="grid-2">
      <div className="card chart-card">
        <h3>Resume Skills</h3>
        <div className="chart-center">
        <Pie
          data={{
            labels: resumeSkills,
            datasets: [{
              data: resumeSkills.map(() => 1),
              backgroundColor: [
                "#2196F3", "#4CAF50", "#FFC107",
                "#FF5722", "#9C27B0", "#00BCD4"
              ],
            }]
          }}
        />
        </div>
      </div>
      <div className="card chart-card">
        <h3>JD Skills</h3>
        <div className="chart-center">
        <Pie
          data={{
            labels: jdSkills,
            datasets: [{
              data: jdSkills.map(() => 1),
              backgroundColor: [
                "#E91E63", "#3F51B5", "#009688",
                "#CDDC39", "#FFEB3B", "#795548"
              ],
            }]
          }}
        />
        </div>
      </div>
    </div>
    {/* Suggestions */}
    <div className="card">
      <h3>Suggestions</h3>
      <ul>
        {(data.suggestions || []).map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
    {/* Resume */}
    <div className="card rewritten-card">
      <h3>Rewritten Resume</h3>
      <p className="rewritten-resume">{data.rewritten_resume}</p>
    </div>
    </main>
    <footer className="home-footer">
      <span>HIRESENSE AI</span>
      <span>MAKE YOUR EXPERIENCE COUNT.</span>
    </footer>
  </div>
);
}
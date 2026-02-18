import { useState } from "react";
import Head from "next/head";

const getScoreColor = (score) => {
  if (score >= 75) return "#00E676";
  if (score >= 50) return "#FFD600";
  return "#FF2D2D";
};

const getVerdict = (score) => {
  if (score >= 85) return "YOU'RE IN THE GAME";
  if (score >= 70) return "SOLID. NEEDS WORK";
  if (score >= 50) return "RISKY. FIX THIS NOW";
  if (score >= 30) return "GETTING REJECTED";
  return "NOT A CHANCE";
};

export default function Home() {
  const [resume, setResume] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const analyze = async () => {
    if (!resume.trim() || !jobDesc.trim()) {
      setError("Paste both your resume and the job description.");
      return;
    }
    setError("");
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume, jobDesc })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (err) {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Will You Get Hired?</title>
        <meta name="description" content="Paste your resume and job description. Get a brutal honest score, your dealbreakers, and a rewritten summary — in seconds." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />
      </Head>

      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #080808; color: #F2F0EB; font-family: 'DM Sans', sans-serif; min-height: 100vh; }
        .app { max-width: 900px; margin: 0 auto; padding: 48px 24px; }
        .eyebrow { font-family: 'DM Mono', monospace; font-size: 11px; letter-spacing: 0.2em; color: #666; text-transform: uppercase; margin-bottom: 12px; }
        .title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(64px, 10vw, 112px); line-height: 0.9; color: #F2F0EB; }
        .title span { color: #FF2D2D; }
        .subtitle { margin-top: 20px; font-size: 15px; color: #666; font-weight: 300; max-width: 480px; line-height: 1.6; margin-bottom: 48px; }
        .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
        @media (max-width: 640px) { .grid { grid-template-columns: 1fr; } }
        .label { font-family: 'DM Mono', monospace; font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: #666; margin-bottom: 8px; }
        textarea { background: #1A1A1A; border: 1px solid #2A2A2A; color: #F2F0EB; font-family: 'DM Mono', monospace; font-size: 12px; line-height: 1.7; padding: 16px; resize: vertical; min-height: 220px; outline: none; transition: border-color 0.2s; width: 100%; }
        textarea:focus { border-color: #F2F0EB; }
        textarea::placeholder { color: #333; }
        .btn { width: 100%; padding: 20px; background: #F2F0EB; color: #080808; font-family: 'Bebas Neue', sans-serif; font-size: 22px; letter-spacing: 0.1em; border: none; cursor: pointer; transition: background 0.15s; }
        .btn:hover:not(:disabled) { background: #FFD600; }
        .btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .loading { display: flex; flex-direction: column; align-items: center; padding: 80px 0; gap: 20px; }
        .loading-bar { width: 200px; height: 2px; background: #2A2A2A; position: relative; overflow: hidden; }
        .loading-bar::after { content: ''; position: absolute; left: -50%; width: 50%; height: 100%; background: #FF2D2D; animation: slide 1s infinite linear; }
        @keyframes slide { to { left: 150%; } }
        .loading-text { font-family: 'DM Mono', monospace; font-size: 11px; color: #666; letter-spacing: 0.15em; text-transform: uppercase; }
        .result { animation: fadeUp 0.4s ease; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .score-block { background: #1A1A1A; border: 1px solid #2A2A2A; padding: 40px; margin-bottom: 16px; display: flex; align-items: center; gap: 40px; }
        @media (max-width: 640px) { .score-block { flex-direction: column; gap: 24px; } }
        .score-number { font-family: 'Bebas Neue', sans-serif; font-size: 100px; line-height: 1; min-width: 180px; text-align: center; }
        .score-verdict { font-family: 'Bebas Neue', sans-serif; font-size: 36px; line-height: 1; margin-bottom: 12px; }
        .score-summary { font-size: 14px; line-height: 1.7; color: #aaa; font-weight: 300; }
        .sections { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
        @media (max-width: 640px) { .sections { grid-template-columns: 1fr; } }
        .section-card { background: #1A1A1A; border: 1px solid #2A2A2A; padding: 24px; }
        .section-title { font-family: 'DM Mono', monospace; font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 16px; }
        .red { color: #FF2D2D; } .green { color: #00E676; } .yellow { color: #FFD600; }
        .item { display: flex; gap: 10px; margin-bottom: 10px; font-size: 13px; line-height: 1.6; color: #ccc; }
        .dot { width: 5px; height: 5px; border-radius: 50%; margin-top: 7px; flex-shrink: 0; }
        .dot-red { background: #FF2D2D; } .dot-green { background: #00E676; } .dot-yellow { background: #FFD600; }
        .rewrite-block { background: #1A1A1A; border: 1px solid #2A2A2A; border-left: 3px solid #FFD600; padding: 28px; margin-bottom: 16px; }
        .rewrite-label { font-family: 'DM Mono', monospace; font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: #FFD600; margin-bottom: 16px; }
        .rewrite-content { font-size: 13px; line-height: 1.8; color: #ccc; white-space: pre-wrap; font-family: 'DM Mono', monospace; }
        .reset-btn { width: 100%; padding: 16px; background: transparent; color: #666; font-family: 'DM Mono', monospace; font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; border: 1px solid #2A2A2A; cursor: pointer; transition: all 0.2s; margin-bottom: 48px; }
        .reset-btn:hover { border-color: #F2F0EB; color: #F2F0EB; }
        .error-msg { background: #1a0000; border: 1px solid #FF2D2D; color: #FF2D2D; padding: 16px 20px; font-family: 'DM Mono', monospace; font-size: 12px; margin-bottom: 16px; }
        .built-by { text-align: center; font-family: 'DM Mono', monospace; font-size: 10px; color: #333; letter-spacing: 0.15em; text-transform: uppercase; }
        .built-by a { color: #555; text-decoration: none; transition: color 0.2s; }
        .built-by a:hover { color: #F2F0EB; }
      `}</style>

      <div className="app">
        <div className="eyebrow">Built by Syed Soban Shahid · K.AI Labs</div>
        <div className="title">WILL YOU<br /><span>GET HIRED?</span></div>
        <div className="subtitle">Paste your resume and the job description. See exactly what ATS sees — your score, your dealbreakers, and a rewritten summary ready to copy.</div>

        {!result && !loading && (
          <>
            {error && <div className="error-msg">{error}</div>}
            <div className="grid">
              <div>
                <div className="label">Your Resume</div>
                <textarea placeholder="Paste your full resume here..." value={resume} onChange={e => setResume(e.target.value)} />
              </div>
              <div>
                <div className="label">Job Description</div>
                <textarea placeholder="Paste the full job description here..." value={jobDesc} onChange={e => setJobDesc(e.target.value)} />
              </div>
            </div>
            <button className="btn" onClick={analyze} disabled={!resume.trim() || !jobDesc.trim()}>
              GIVE IT TO ME STRAIGHT →
            </button>
          </>
        )}

        {loading && (
          <div className="loading">
            <div className="loading-bar" />
            <div className="loading-text">Reading between the lines...</div>
          </div>
        )}

        {result && (
          <div className="result">
            <div className="score-block">
              <div className="score-number" style={{ color: getScoreColor(result.score) }}>{result.score}</div>
              <div>
                <div className="score-verdict" style={{ color: getScoreColor(result.score) }}>{getVerdict(result.score)}</div>
                <div className="score-summary">{result.summary}</div>
              </div>
            </div>

            <div className="sections">
              <div className="section-card">
                <div className="section-title red">💀 Dealbreakers</div>
                {result.dealbreakers?.map((d, i) => (
                  <div className="item" key={i}><div className="dot dot-red" /><span>{d}</span></div>
                ))}
              </div>
              <div className="section-card">
                <div className="section-title green">✓ Actual Strengths</div>
                {result.strengths?.map((s, i) => (
                  <div className="item" key={i}><div className="dot dot-green" /><span>{s}</span></div>
                ))}
              </div>
            </div>

            <div className="section-card" style={{ marginBottom: 16 }}>
              <div className="section-title yellow">⚡ Fix These Before You Apply</div>
              {result.fixes?.map((f, i) => (
                <div className="item" key={i}><div className="dot dot-yellow" /><span>{f}</span></div>
              ))}
            </div>

            <div className="rewrite-block">
              <div className="rewrite-label">✦ Rewritten Summary — Copy This</div>
              <div className="rewrite-content">{result.rewrite}</div>
            </div>

            <button className="reset-btn" onClick={() => { setResult(null); setResume(""); setJobDesc(""); }}>
              ↩ Analyze Another
            </button>
          </div>
        )}

        <div className="built-by">
          Built in 2 hours by <a href="https://linkedin.com/in/syedsobanshahid" target="_blank">Soban Shahid</a> · Follow for daily builds
        </div>
      </div>
    </>
  );
}

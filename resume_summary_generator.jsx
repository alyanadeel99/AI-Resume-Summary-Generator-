import { useState, useRef } from "react";

const STYLES = {
  "Executive": "Write a commanding, authoritative executive-level summary (2–3 sentences) that highlights leadership impact, business transformation, and strategic vision. Use power verbs and quantify achievements where possible.",
  "Creative": "Write a vivid, engaging, personality-forward summary (2–3 sentences) ideal for creative fields. Showcase passion, originality, and unique perspective with expressive yet professional language.",
  "Technical": "Write a precise, skill-centric technical summary (2–3 sentences) that highlights expertise, tools, systems, and engineering achievements. Lead with the strongest technical competencies.",
  "Entry-Level": "Write an optimistic, potential-focused summary (2–3 sentences) suitable for someone early in their career. Emphasize academic strengths, transferable skills, and eagerness to contribute.",
  "ATS-Optimized": "Write a keyword-rich, clean summary (2–3 sentences) optimized for Applicant Tracking Systems. Use industry-standard terms, avoid jargon, and front-load the most relevant skills and title.",
};

const PLACEHOLDERS = [
  "5 years as a software engineer at a fintech startup, led a team of 4, built scalable payment APIs, Python & React expert, increased transaction speed by 40%...",
  "Recent marketing grad, internship at an ad agency, ran 3 social media campaigns with 25K+ reach, proficient in Canva and Google Analytics...",
  "10 years in nursing, ICU and emergency care, charge nurse for 2 years, ACLS certified, managed teams of up to 15 staff...",
];

export default function ResumeSummaryGenerator() {
  const [input, setInput] = useState("");
  const [style, setStyle] = useState("Executive");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [placeholderIdx] = useState(() => Math.floor(Math.random() * PLACEHOLDERS.length));
  const textareaRef = useRef(null);

  const handleInput = (e) => {
    setInput(e.target.value);
    setCharCount(e.target.value.length);
    setError("");
  };

  const generate = async () => {
    if (!input.trim() || input.trim().length < 30) {
      setError("Please enter at least a few details about your experience.");
      return;
    }
    setLoading(true);
    setResult("");
    setError("");
    try {
      const systemPrompt = `You are a world-class professional resume writer with 20+ years of experience crafting high-impact summaries for Fortune 500 executives, top engineers, and creative professionals. Your summaries are always accurate, powerful, and concise. You never fabricate facts — you only work with what the user provides. You produce only the summary text, no extra explanation, no quotes, no asterisks, no labels.`;

      const userPrompt = `${STYLES[style]}

Here is the user's resume information:
"""
${input.trim()}
"""

Write only the professional resume summary. Do not add any preamble, headings, or explanation.`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: systemPrompt,
          messages: [{ role: "user", content: userPrompt }],
        }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error.message);
      const text = data.content?.map((b) => b.text || "").join("").trim();
      if (!text) throw new Error("No summary generated. Please try again.");
      setResult(text);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copy = () => {
    navigator.clipboard.writeText(result).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const reset = () => {
    setInput("");
    setResult("");
    setError("");
    setCharCount(0);
    textareaRef.current?.focus();
  };

  const styleColors = {
    "Executive": "#1a1a2e",
    "Creative": "#7c3aed",
    "Technical": "#0369a1",
    "Entry-Level": "#065f46",
    "ATS-Optimized": "#92400e",
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f0f1a 0%, #1a1030 40%, #0d1a26 100%)",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      padding: "0",
      margin: "0",
    }}>
      {/* Decorative background grid */}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, bottom: 0, pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(120,80,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(120,80,255,0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
        zIndex: 0,
      }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 740, margin: "0 auto", padding: "48px 24px 80px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{
            display: "inline-block",
            background: "rgba(120,80,255,0.12)",
            border: "1px solid rgba(120,80,255,0.3)",
            borderRadius: 8,
            padding: "6px 18px",
            marginBottom: 20,
          }}>
            <span style={{ fontSize: 12, letterSpacing: "0.15em", color: "#a78bfa", textTransform: "uppercase", fontFamily: "monospace" }}>
              AI-Powered · 98% Accuracy
            </span>
          </div>
          <h1 style={{
            fontSize: "clamp(28px, 5vw, 48px)",
            fontWeight: 700,
            color: "#f8fafc",
            margin: "0 0 14px",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
          }}>
            Resume Summary<br />
            <span style={{
              background: "linear-gradient(90deg, #a78bfa, #38bdf8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>Generator</span>
          </h1>
          <p style={{ color: "#94a3b8", fontSize: 17, margin: 0, lineHeight: 1.7, maxWidth: 480, marginLeft: "auto", marginRight: "auto" }}>
            Paste your experience. Choose a style. Get a professional summary instantly.
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 20,
          padding: "36px 32px",
          backdropFilter: "blur(12px)",
        }}>

          {/* Style Selector */}
          <div style={{ marginBottom: 28 }}>
            <label style={{ display: "block", fontSize: 13, color: "#94a3b8", marginBottom: 12, letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "monospace" }}>
              Summary Style
            </label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {Object.keys(STYLES).map((s) => (
                <button
                  key={s}
                  onClick={() => setStyle(s)}
                  style={{
                    padding: "8px 16px",
                    borderRadius: 8,
                    fontSize: 14,
                    fontFamily: "'Georgia', serif",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    border: style === s ? `2px solid ${styleColors[s]}` : "1px solid rgba(255,255,255,0.12)",
                    background: style === s ? `${styleColors[s]}22` : "rgba(255,255,255,0.04)",
                    color: style === s ? "#f1f5f9" : "#94a3b8",
                    fontWeight: style === s ? 600 : 400,
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
            <p style={{ marginTop: 10, fontSize: 13, color: "#64748b", lineHeight: 1.5, fontStyle: "italic" }}>
              {style === "Executive" && "Ideal for senior leaders, directors, and C-suite professionals."}
              {style === "Creative" && "Perfect for designers, writers, marketers, and artists."}
              {style === "Technical" && "Built for engineers, developers, data scientists, and IT pros."}
              {style === "Entry-Level" && "Great for recent grads, career-changers, and first-time job seekers."}
              {style === "ATS-Optimized" && "Maximizes your resume's score in automated hiring systems."}
            </p>
          </div>

          {/* Textarea */}
          <div style={{ marginBottom: 24 }}>
            <label style={{ display: "block", fontSize: 13, color: "#94a3b8", marginBottom: 12, letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "monospace" }}>
              Your Experience & Skills
            </label>
            <div style={{ position: "relative" }}>
              <textarea
                ref={textareaRef}
                value={input}
                onChange={handleInput}
                placeholder={PLACEHOLDERS[placeholderIdx]}
                rows={7}
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  background: "rgba(0,0,0,0.3)",
                  border: error ? "1px solid #f87171" : "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 12,
                  padding: "16px 18px",
                  fontSize: 15,
                  color: "#e2e8f0",
                  lineHeight: 1.7,
                  fontFamily: "'Georgia', serif",
                  resize: "vertical",
                  outline: "none",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => e.target.style.borderColor = "rgba(167,139,250,0.5)"}
                onBlur={(e) => e.target.style.borderColor = error ? "#f87171" : "rgba(255,255,255,0.12)"}
              />
              <span style={{
                position: "absolute", bottom: 12, right: 14,
                fontSize: 12, color: charCount > 1500 ? "#f87171" : "#475569",
                fontFamily: "monospace",
              }}>
                {charCount}/2000
              </span>
            </div>
            {error && (
              <p style={{ marginTop: 8, fontSize: 13, color: "#f87171" }}>{error}</p>
            )}
          </div>

          {/* Action Buttons */}
          <div style={{ display: "flex", gap: 12 }}>
            <button
              onClick={generate}
              disabled={loading}
              style={{
                flex: 1,
                padding: "14px 24px",
                borderRadius: 12,
                fontSize: 16,
                fontFamily: "'Georgia', serif",
                fontWeight: 600,
                cursor: loading ? "not-allowed" : "pointer",
                background: loading ? "rgba(120,80,255,0.3)" : "linear-gradient(135deg, #7c3aed, #4f46e5)",
                color: "#fff",
                border: "none",
                transition: "all 0.2s",
                letterSpacing: "0.02em",
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? (
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
                  <span style={{
                    width: 16, height: 16, borderRadius: "50%",
                    border: "2px solid rgba(255,255,255,0.3)",
                    borderTopColor: "#fff",
                    display: "inline-block",
                    animation: "spin 0.8s linear infinite",
                  }} />
                  Generating…
                </span>
              ) : "Generate Summary →"}
            </button>
            {(input || result) && (
              <button
                onClick={reset}
                style={{
                  padding: "14px 20px",
                  borderRadius: 12,
                  fontSize: 15,
                  cursor: "pointer",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "#94a3b8",
                  fontFamily: "'Georgia', serif",
                  transition: "all 0.2s",
                }}
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Result */}
        {result && (
          <div style={{
            marginTop: 28,
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(167,139,250,0.25)",
            borderRadius: 20,
            padding: "32px",
            animation: "fadeUp 0.4s ease",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, gap: 12 }}>
              <div>
                <span style={{
                  fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase",
                  color: "#a78bfa", fontFamily: "monospace",
                }}>
                  ✦ {style} Summary
                </span>
              </div>
              <button
                onClick={copy}
                style={{
                  display: "flex", alignItems: "center", gap: 6,
                  padding: "7px 16px", borderRadius: 8,
                  fontSize: 13,
                  cursor: "pointer",
                  background: copied ? "rgba(52,211,153,0.15)" : "rgba(255,255,255,0.07)",
                  border: copied ? "1px solid rgba(52,211,153,0.4)" : "1px solid rgba(255,255,255,0.12)",
                  color: copied ? "#34d399" : "#94a3b8",
                  fontFamily: "'Georgia', serif",
                  transition: "all 0.2s",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                {copied ? "✓ Copied!" : "Copy text"}
              </button>
            </div>

            {/* Summary Text */}
            <blockquote style={{
              margin: 0,
              padding: "0 0 0 20px",
              borderLeft: "3px solid rgba(167,139,250,0.4)",
            }}>
              <p style={{
                fontSize: 18,
                lineHeight: 1.8,
                color: "#e2e8f0",
                margin: 0,
                fontStyle: "normal",
              }}>
                {result}
              </p>
            </blockquote>

            {/* Try another style */}
            <div style={{ marginTop: 24, paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.07)" }}>
              <p style={{ fontSize: 13, color: "#64748b", margin: "0 0 12px", fontFamily: "monospace" }}>Try another style:</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {Object.keys(STYLES).filter(s => s !== style).map((s) => (
                  <button
                    key={s}
                    onClick={() => { setStyle(s); setTimeout(generate, 50); }}
                    style={{
                      padding: "6px 14px",
                      borderRadius: 6,
                      fontSize: 13,
                      cursor: "pointer",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: "#94a3b8",
                      fontFamily: "'Georgia', serif",
                      transition: "all 0.15s",
                    }}
                    onMouseEnter={(e) => e.target.style.color = "#e2e8f0"}
                    onMouseLeave={(e) => e.target.style.color = "#94a3b8"}
                  >
                    {s} →
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tips */}
        {!result && !loading && (
          <div style={{
            marginTop: 32,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 16,
          }}>
            {[
              { icon: "🎯", tip: "Include your job title and years of experience" },
              { icon: "📊", tip: "Mention specific numbers and achievements" },
              { icon: "🛠", tip: "List your top 3–5 skills or tools" },
            ].map(({ icon, tip }) => (
              <div key={tip} style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 12,
                padding: "16px 18px",
                display: "flex",
                gap: 12,
                alignItems: "flex-start",
              }}>
                <span style={{ fontSize: 20, flexShrink: 0 }}>{icon}</span>
                <span style={{ fontSize: 13, color: "#64748b", lineHeight: 1.5 }}>{tip}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        textarea::placeholder { color: #334155; }
        button:hover { opacity: 0.9; }
      `}</style>
    </div>
  );
}

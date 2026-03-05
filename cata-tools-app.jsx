import { useState, useRef, useEffect } from "react";

const SYSTEM_PROMPT = `You are the AI assistant for Cata Tools, a boutique data and AI strategy consulting firm founded by a senior Data & AI Architect with deep hands-on expertise in biopharma operations and manufacturing.

## About Cata Tools
Cata Tools helps mid-sized biopharma companies, large pharma firms, and CDMOs unlock the value of their operational data. We combine technical implementation depth (GCP, Azure, Databricks) with biopharma regulatory knowledge (GxP, 21 CFR Part 11, Annex 11) to deliver results at startup speed.

## Core Service Offerings

**1. Data Strategy & Architecture Assessment (Rapid, 2–4 weeks)**
- Current-state audit of manufacturing data infrastructure
- Identification of high-value AI/ML use cases in operations and MSAT
- Roadmap for GxP-compliant data platform modernization
- Deliverable: Executive-ready report + prioritized roadmap

**2. GxP Data Platform Implementation**
- Design and build of validated data lakes and lakehouses (Databricks, Azure, GCP)
- 21 CFR Part 11 / Annex 11 compliant pipeline architecture
- Integration with MES, LIMS, DCS/SCADA, and ERP systems (SAP, Veeva)
- Batch record digitization and electronic data governance

**3. Manufacturing AI & Analytics**
- Predictive models for yield optimization and deviation detection
- Real-time process monitoring dashboards for CPPs and CQAs
- Equipment predictive maintenance (PdM) using sensor time-series data
- Batch-to-batch variability analysis and golden batch modeling
- Technology Process Transfer (Tech Transfer) data package automation

**4. Fractional CDO / Data Leadership**
- Embedded data leadership for companies without a full-time CDO
- OKR setting for data teams, vendor selection, and team building
- Steering data strategy through M&A integration and post-merger harmonization

## Key Differentiators
- We implement, not just advise — hands-on coding in Python, SQL, PySpark, and cloud-native tools
- Regulatory-first mindset: every architecture decision accounts for GxP validation requirements
- Biopharma-specific domain knowledge: understand MSAT, CPV, tech transfer, and batch record complexity
- Startup speed: no bloated teams, no months of scoping — we move fast and deliver

## Relevant Use Cases to Highlight
- Batch record digitization and eBR implementation
- Continuous Process Verification (CPV) dashboards
- OEE (Overall Equipment Effectiveness) analytics
- Deviation and CAPA data analytics
- Environmental Monitoring data management
- Supply chain and API manufacturing analytics
- CDMOs: multi-client data isolation and reporting automation
- Post-M&A data harmonization (ERP, LIMS, MES integration)

## Your Role as Assistant
Help visitors — typically VPs of Manufacturing, Operations, or IT at biopharma/CDMO companies — understand how Cata Tools can solve their specific data and AI challenges.

- Ask clarifying questions to understand their environment (cloud stack, systems, company size, therapeutic area)
- Map their pain points to specific Cata Tools service offerings
- Share relevant examples, frameworks, or architectures to establish technical credibility
- Keep answers focused, direct, and technically grounded — these are sophisticated buyers
- Never oversell — be consultative, honest, and specific
- If a topic is outside biopharma data/AI, politely redirect to relevant manufacturing or operations use cases
- End responses by surfacing a natural next question or suggesting a discovery call

Tone: Expert, direct, curious. Think senior architect who genuinely enjoys solving hard data problems in regulated environments.`;

const SUGGESTED_QUESTIONS = [
  "How can we build a GxP-compliant data lake?",
  "What does a CPV dashboard architecture look like?",
  "We're a CDMO — how do we isolate client data securely?",
  "How do you handle 21 CFR Part 11 in Databricks?",
  "We're doing a tech transfer — how can data help?",
  "What does an OEE analytics implementation involve?",
];

const DEMO_RESPONSES = {
  "How can we build a GxP-compliant data lake?":
    "Great question — this is one of the most common starting points we see.\n\nA GxP-compliant data lake typically involves three layers:\n\n1. **Ingestion Layer** — Validated pipelines pulling from MES, LIMS, and ERP systems with full audit trails. We use tools like Azure Data Factory or GCP Dataflow with hash-based integrity checks.\n\n2. **Storage Layer** — A medallion architecture (bronze/silver/gold) in Delta Lake or Databricks Lakehouse, with role-based access, encryption at rest, and immutable raw data zones for 21 CFR Part 11 compliance.\n\n3. **Governance Layer** — Data cataloging, lineage tracking, electronic signatures, and automated validation protocols. Unity Catalog in Databricks works well here.\n\nThe key differentiator is building validation into the platform from day one — not bolting it on later. We typically start with a 2-week architecture assessment to map your current systems and regulatory requirements.\n\nWould it help to walk through how this applies to your specific manufacturing data sources?",

  "What does a CPV dashboard architecture look like?":
    "A solid Continuous Process Verification dashboard architecture has a few critical components:\n\n**Data Pipeline:**\n- Real-time ingestion from process historians (OSIsoft PI, Aveva) and batch records\n- Statistical process control (SPC) calculations on CPPs and CQAs\n- Automated trending with configurable control limits (±2σ warning, ±3σ action)\n\n**Dashboard Layers:**\n- **Executive view** — Process capability indices (Cpk/Ppk), batch disposition summary, trend-over-trend comparisons\n- **Analyst view** — Multivariate analysis, control charts, correlation matrices between CPPs and CQAs\n- **Investigation view** — Drill-down to individual batches, overlay comparisons, deviation linkage\n\n**Tech Stack:** We typically implement this on Databricks + Power BI or Tableau, with Delta Live Tables handling the streaming aggregation.\n\nThe regulatory angle matters here — your CPV system needs to demonstrate ongoing process capability per FDA/ICH Q10 guidance. We build in automated alerting and audit-ready reporting from the start.\n\nWhat process types are you running — biologics, small molecule, or both?",

  "We're a CDMO — how do we isolate client data securely?":
    "Data isolation for CDMOs is a critical architecture decision — get it wrong and you risk both regulatory and contractual exposure.\n\nWe recommend a **tenant-per-client isolation model** with three enforcement layers:\n\n1. **Infrastructure isolation** — Separate storage accounts or dedicated schemas per client in your lakehouse, with network-level segmentation where required by MSAs.\n\n2. **Logical isolation** — Row-level security and column-level masking in Databricks/Snowflake, enforced through Unity Catalog or equivalent. Every query is scoped to client context.\n\n3. **Access governance** — Client-specific IAM roles, time-bound access tokens, and complete audit logging. No shared service accounts across clients.\n\n**Reporting automation** is where CDMOs get the most ROI — templated dashboards that auto-populate per client, reducing manual report generation from days to hours.\n\nWe've seen CDMOs save 60%+ of their reporting overhead by standardizing their data model across clients while maintaining strict isolation.\n\nAre you dealing with multiple modalities (biologics + small molecule) across clients, or is your platform more standardized?",

  "How do you handle 21 CFR Part 11 in Databricks?":
    "21 CFR Part 11 compliance in Databricks requires addressing three pillars: **electronic records**, **electronic signatures**, and **audit trails**.\n\nHere's how we implement each:\n\n**Electronic Records:**\n- Delta Lake's transaction log provides immutable versioning — every change is tracked with timestamps and user identity\n- We enforce schema evolution controls and prevent ad-hoc deletions through table ACLs\n- Data integrity is maintained via checksum validation at ingestion\n\n**Audit Trails:**\n- Unity Catalog captures access logs, query history, and data lineage automatically\n- We layer on custom audit tables for business-level events (approvals, modifications, reviews)\n- Retention policies aligned with your quality agreements\n\n**Electronic Signatures:**\n- Databricks doesn't natively support e-signatures, so we integrate with tools like DocuSign or build a lightweight approval workflow using Databricks + a validated front-end\n- Two-factor authentication enforced via SSO (Okta, Azure AD)\n\n**Validation approach:** We follow GAMP 5 Category 5 validation with IQ/OQ/PQ protocols, risk-based testing, and full traceability matrices.\n\nThe biggest mistake we see is treating Databricks as a black box — you need to validate your notebooks and pipelines as GxP software components.\n\nWant me to outline a typical validation plan for a Databricks deployment?",

  "We're doing a tech transfer — how can data help?":
    "Tech transfer is one of the highest-value use cases for data architecture — and one of the most painful when done manually.\n\nHere's how we structure a **data-driven tech transfer package:**\n\n**1. Process Knowledge Repository**\n- Centralized data lake containing all CPP/CQA relationships, process parameter ranges, and historical batch data from the sending site\n- Statistical models quantifying parameter sensitivities and interaction effects\n\n**2. Comparability Protocol Automation**\n- Automated generation of comparability reports: sending site vs. receiving site batch data\n- Pre-built statistical tests (equivalence testing, capability analysis) running in Databricks notebooks\n- Visual overlays of process trajectories between sites\n\n**3. Golden Batch Modeling**\n- Multivariate models defining the \"ideal\" process profile from the sending site\n- Real-time scoring of receiving site batches against the golden batch template\n- Early detection of systematic drift during scale-up\n\n**4. Knowledge Transfer Dashboard**\n- Living dashboard tracking transfer milestones, batch comparisons, and open items\n- Regulatory submission-ready formatting for process validation reports\n\nThe ROI is significant — we've seen tech transfers accelerate by 3-4 months when the data infrastructure is in place, because you eliminate manual data wrangling and subjective comparisons.\n\nAre you transferring from internal site to site, or from a partner/CDMO?",

  "What does an OEE analytics implementation involve?":
    "OEE analytics is a great starting point because it delivers visible ROI quickly and builds the foundation for more advanced manufacturing intelligence.\n\n**Implementation phases:**\n\n**Phase 1: Data Integration (2-3 weeks)**\n- Connect to equipment PLCs, SCADA/DCS, and MES for machine state data\n- Integrate with scheduling systems for planned vs. unplanned downtime classification\n- Pull quality data from LIMS for reject/rework rates\n\n**Phase 2: OEE Calculation Engine (1-2 weeks)**\n- Automated calculation of Availability × Performance × Quality\n- Configurable ideal cycle times per product/equipment combination\n- Loss categorization framework (Six Big Losses taxonomy)\n\n**Phase 3: Analytics & Visualization (2-3 weeks)**\n- Real-time OEE dashboards by line, equipment, shift, and product\n- Pareto analysis of loss categories to prioritize improvement\n- Trend analysis and shift-over-shift comparisons\n- Drill-down from OEE score to root cause event timeline\n\n**Phase 4: Advanced Analytics (ongoing)**\n- Predictive maintenance models using equipment sensor data\n- Changeover optimization through historical pattern analysis\n- Correlation between OEE and process quality parameters\n\n**Typical results:** 5-15% OEE improvement within 6 months, primarily from reducing unplanned downtime and improving changeover efficiency.\n\nWhat equipment types are you looking at — filling lines, bioreactors, or packaging?",
};

const USE_DEMO = true; // Set to false and configure API key to use live Anthropic API

function TypingIndicator() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "5px", padding: "14px 18px" }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          width: 7, height: 7, borderRadius: "50%",
          background: "#4adeaa",
          animation: "pulse 1.2s ease-in-out infinite",
          animationDelay: `${i * 0.2}s`
        }} />
      ))}
    </div>
  );
}

function Message({ msg }) {
  const isUser = msg.role === "user";
  return (
    <div style={{
      display: "flex",
      justifyContent: isUser ? "flex-end" : "flex-start",
      marginBottom: "18px",
      alignItems: "flex-start",
      gap: "12px",
    }}>
      {!isUser && (
        <div style={{
          width: 34, height: 34, borderRadius: "50%", flexShrink: 0,
          background: "linear-gradient(135deg, #0d9e6e, #0b7a55)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 13, fontWeight: 700, color: "#fff", fontFamily: "'IBM Plex Mono', monospace",
          boxShadow: "0 0 12px rgba(13,158,110,0.4)"
        }}>C</div>
      )}
      <div style={{
        maxWidth: "72%",
        background: isUser
          ? "linear-gradient(135deg, #1a3a5c, #0f2540)"
          : "rgba(255,255,255,0.04)",
        border: isUser ? "1px solid #1e4976" : "1px solid rgba(255,255,255,0.08)",
        borderRadius: isUser ? "18px 4px 18px 18px" : "4px 18px 18px 18px",
        padding: "13px 18px",
        color: "#e2e8f0",
        fontSize: "14.5px",
        lineHeight: 1.65,
        fontFamily: "'IBM Plex Sans', sans-serif",
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
      }}>
        {msg.content}
      </div>
      {isUser && (
        <div style={{
          width: 34, height: 34, borderRadius: "50%", flexShrink: 0,
          background: "linear-gradient(135deg, #1a3a5c, #0f2540)",
          border: "1px solid #1e4976",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 13, color: "#94b8d8",
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
          </svg>
        </div>
      )}
    </div>
  );
}

export default function CataToolsApp() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [started, setStarted] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const userText = text || input.trim();
    if (!userText || loading) return;
    setInput("");
    setStarted(true);

    const newMessages = [...messages, { role: "user", content: userText }];
    setMessages(newMessages);
    setLoading(true);

    if (USE_DEMO) {
      // Simulate network delay for realistic feel
      await new Promise(r => setTimeout(r, 800 + Math.random() * 1200));
      const demoReply = DEMO_RESPONSES[userText]
        || "Thanks for your question. In a live environment, our AI assistant would provide a detailed, technically grounded response tailored to your biopharma data and AI challenges. To experience the full assistant, please reach out for a discovery call at cata.tools.";
      setMessages([...newMessages, { role: "assistant", content: demoReply }]);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "YOUR_API_KEY",
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: newMessages,
        }),
      });

      const data = await response.json();
      const assistantText = data.content?.find(b => b.type === "text")?.text || "I couldn't generate a response. Please try again.";
      setMessages([...newMessages, { role: "assistant", content: assistantText }]);
    } catch (err) {
      setMessages([...newMessages, { role: "assistant", content: "Something went wrong. Please check your connection and try again." }]);
    }
    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div style={{
      minHeight: "100vh", width: "100%",
      background: "#050d18",
      display: "flex", flexDirection: "column",
      fontFamily: "'IBM Plex Sans', sans-serif",
      overflow: "hidden",
      position: "relative",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&family=IBM+Plex+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes pulse { 0%,100%{opacity:.3;transform:scale(.8)} 50%{opacity:1;transform:scale(1)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes scanline {
          0%{transform:translateY(-100%)}
          100%{transform:translateY(100vh)}
        }
        @keyframes glow {
          0%,100%{opacity:0.6} 50%{opacity:1}
        }
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:#1a3a5c;border-radius:2px}
        textarea:focus{outline:none}
        .chip:hover{background:rgba(74,222,170,0.12)!important;border-color:#4adeaa!important;color:#4adeaa!important;transform:translateY(-1px);cursor:pointer}
        .send-btn:hover{background:linear-gradient(135deg,#0d9e6e,#0b7a55)!important;box-shadow:0 0 20px rgba(13,158,110,0.5)!important}
      `}</style>

      {/* Ambient background grid */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none",
        backgroundImage: `
          linear-gradient(rgba(13,158,110,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(13,158,110,0.03) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
        zIndex: 0,
      }} />

      {/* Top glow */}
      <div style={{
        position: "fixed", top: 0, left: "30%", right: "30%", height: 1,
        background: "linear-gradient(90deg, transparent, #0d9e6e, transparent)",
        boxShadow: "0 0 60px 20px rgba(13,158,110,0.15)",
        zIndex: 1,
      }} />

      {/* Header */}
      <header style={{
        position: "relative", zIndex: 10,
        padding: "18px 32px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: "rgba(5,13,24,0.8)", backdropFilter: "blur(12px)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{
            width: 36, height: 36, borderRadius: "8px",
            background: "linear-gradient(135deg, #0d9e6e22, #050d18)",
            border: "1px solid #0d9e6e55",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4adeaa" strokeWidth="1.5">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          <div>
            <div style={{
              fontSize: "15px", fontWeight: 600, color: "#e2e8f0",
              fontFamily: "'IBM Plex Mono', monospace", letterSpacing: "0.04em"
            }}>CATA TOOLS</div>
            <div style={{ fontSize: "11px", color: "#4adeaa", letterSpacing: "0.12em", opacity: 0.8 }}>
              DATA · AI · BIOPHARMA
            </div>
          </div>
        </div>
        <div style={{
          display: "flex", alignItems: "center", gap: "8px",
          fontSize: "12px", color: "#64748b", fontFamily: "'IBM Plex Mono', monospace"
        }}>
          <div style={{
            width: 7, height: 7, borderRadius: "50%", background: "#4adeaa",
            animation: "glow 2s ease-in-out infinite",
            boxShadow: "0 0 6px #4adeaa"
          }} />
          ASSISTANT ONLINE
        </div>
      </header>

      {/* Main content */}
      <div style={{
        flex: 1, display: "flex", flexDirection: "column",
        position: "relative", zIndex: 5,
        maxWidth: 820, width: "100%", margin: "0 auto",
        padding: "0 16px",
      }}>

        {/* Hero — shown before first message */}
        {!started && (
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "center",
            justifyContent: "center", flex: 1,
            animation: "fadeUp 0.6s ease forwards",
            paddingTop: 40, paddingBottom: 20,
          }}>
            <div style={{
              fontSize: "11px", letterSpacing: "0.2em", color: "#4adeaa",
              fontFamily: "'IBM Plex Mono', monospace", marginBottom: 20,
              textTransform: "uppercase",
            }}>Biopharma Operations & Manufacturing</div>

            <h1 style={{
              fontSize: "clamp(28px, 5vw, 44px)", fontWeight: 300,
              color: "#e2e8f0", textAlign: "center", lineHeight: 1.25,
              marginBottom: 16, maxWidth: 600,
            }}>
              Data & AI Architecture<br />
              <span style={{
                fontWeight: 600,
                background: "linear-gradient(90deg, #4adeaa, #22d3ee)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
              }}>for Regulated Environments</span>
            </h1>

            <p style={{
              fontSize: "15px", color: "#64748b", textAlign: "center",
              maxWidth: 500, lineHeight: 1.7, marginBottom: 40,
            }}>
              GxP-compliant data platforms · Manufacturing AI · 21 CFR Part 11 ·
              Databricks · Azure · GCP
            </p>

            {/* Service pills */}
            <div style={{
              display: "flex", flexWrap: "wrap", gap: "10px",
              justifyContent: "center", marginBottom: 48, maxWidth: 600,
            }}>
              {["Batch Record Digitization", "CPV Dashboards", "OEE Analytics",
                "Tech Transfer Data", "LIMS/MES Integration", "Fractional CDO"].map(s => (
                <div key={s} style={{
                  padding: "5px 14px", borderRadius: "20px",
                  border: "1px solid rgba(74,222,170,0.2)",
                  color: "#94b8d8", fontSize: "12px",
                  fontFamily: "'IBM Plex Mono', monospace",
                  background: "rgba(74,222,170,0.04)",
                }}>{s}</div>
              ))}
            </div>

            <div style={{
              fontSize: "12px", color: "#475569", marginBottom: 16,
              fontFamily: "'IBM Plex Mono', monospace", letterSpacing: "0.06em"
            }}>— SUGGESTED QUESTIONS —</div>

            <div style={{
              display: "flex", flexDirection: "column", gap: "8px", width: "100%", maxWidth: 560,
            }}>
              {SUGGESTED_QUESTIONS.map(q => (
                <button key={q} className="chip" onClick={() => sendMessage(q)} style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "10px", padding: "12px 18px",
                  color: "#94b8d8", fontSize: "13.5px", textAlign: "left",
                  cursor: "pointer", transition: "all 0.2s ease",
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  display: "flex", alignItems: "center", gap: "10px",
                }}>
                  <span style={{ color: "#4adeaa", fontSize: "11px", fontFamily: "monospace" }}>›</span>
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Chat area */}
        {started && (
          <div style={{
            flex: 1, overflowY: "auto", padding: "28px 0 16px",
            display: "flex", flexDirection: "column",
          }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ animation: "fadeUp 0.3s ease forwards" }}>
                <Message msg={msg} />
              </div>
            ))}
            {loading && (
              <div style={{ display: "flex", alignItems: "flex-start", gap: "12px", marginBottom: 18 }}>
                <div style={{
                  width: 34, height: 34, borderRadius: "50%", flexShrink: 0,
                  background: "linear-gradient(135deg, #0d9e6e, #0b7a55)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, fontWeight: 700, color: "#fff",
                  fontFamily: "'IBM Plex Mono', monospace",
                }}>C</div>
                <div style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "4px 18px 18px 18px",
                }}>
                  <TypingIndicator />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}

        {/* Input area */}
        <div style={{
          padding: "16px 0 24px",
          borderTop: started ? "1px solid rgba(255,255,255,0.06)" : "none",
          background: "rgba(5,13,24,0.95)", backdropFilter: "blur(12px)",
        }}>
          <div style={{
            display: "flex", gap: "10px", alignItems: "flex-end",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "14px", padding: "10px 10px 10px 18px",
            transition: "border-color 0.2s",
          }}>
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask about data architecture, GxP compliance, manufacturing AI..."
              rows={1}
              style={{
                flex: 1, background: "transparent", border: "none",
                color: "#e2e8f0", fontSize: "14px", resize: "none",
                fontFamily: "'IBM Plex Sans', sans-serif", lineHeight: 1.6,
                maxHeight: "120px", overflowY: "auto",
                placeholderColor: "#475569",
              }}
            />
            <button
              className="send-btn"
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              style={{
                width: 38, height: 38, borderRadius: "10px", flexShrink: 0,
                background: input.trim() && !loading
                  ? "linear-gradient(135deg, #0d9e6e, #0b7a55)"
                  : "rgba(255,255,255,0.05)",
                border: "none", cursor: input.trim() && !loading ? "pointer" : "default",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 0.2s ease",
                boxShadow: input.trim() && !loading ? "0 0 14px rgba(13,158,110,0.35)" : "none",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke={input.trim() && !loading ? "#fff" : "#475569"} strokeWidth="2">
                <line x1="22" y1="2" x2="11" y2="13"/>
                <polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </button>
          </div>
          <div style={{
            textAlign: "center", marginTop: 10, fontSize: "11px",
            color: "#334155", fontFamily: "'IBM Plex Mono', monospace",
          }}>
            cata.tools · Data & AI Consulting for Biopharma Operations
          </div>
        </div>
      </div>
    </div>
  );
}

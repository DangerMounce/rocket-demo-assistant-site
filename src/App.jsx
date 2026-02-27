import { useEffect } from 'react';
import { track } from './lib/analytics';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Card from './components/Card';
import MetaCard from './components/MetaCard';

const navItems = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how' },
  { label: 'Example', href: '#example' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Access', href: '#access' },
];

const whatRocketIs = [
  'Embedded Chrome side-panel experience',
  'Knowledge-base grounded responses',
  'Structured demo evaluation framework',
  'Audio and Gong recording assessment',
  'Persona-aligned talk tracks',
  'Accuracy validation against product documentation',
];

const practitioners = ['Sales Engineers', 'Solutions Consultants', 'Product Trainers', 'Enablement Leads'];

const valueThemes = [
  'Reduce demo variability',
  'Improve narrative discipline',
  'Eliminate product overstatement',
  'Increase demo-to-opportunity conversion',
  'Build repeatable demo architecture',
];

const architectureCards = [
  ['Chrome extension side panel', 'Always in context with your demo workflow.'],
  ['n8n webhook orchestration', 'Explicit mode routing with predictable control flow.'],
  ['Pinecone vector retrieval', 'Retrieval-first grounding against approved knowledge.'],
  ['OpenAI orchestration', 'Reasoning and formatting of structured response payloads.'],
  ['Gong + Audio pipelines', 'URL ingestion, transcription, and evaluated scoring.'],
  ['Session-aware memory', 'Threaded context without cross-session leakage.'],
];

const governance = [
  'Mandatory knowledge base consultation',
  'Structured output enforcement',
  'Persona-aware framing',
  'No invented features',
  'Explicit “Not Verified” flagging',
  'Risk of Overstatement detection',
];

const impact = [
  'Better narrative control',
  'Faster ramp for new hires',
  'Higher confidence in product claims',
  'Clear coaching feedback loops',
  'Improved signal integrity',
];

const internalUse = [
  'Internal Chrome extension',
  'Domain-restricted access',
  'Lightweight authentication',
  'Secure webhook handling',
  'Session-scoped processing',
];

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <NavBar navItems={navItems} onAccessClick={() => track('nav_get_access_click', { location: 'top_nav' })} />

      <main id="top">
        <section className="hero section">
          <div className="container hero-grid">
            <div className="reveal">
              <span className="eyebrow">Internal Product</span>
              <h1>Deliver Better Demos. Every Time.</h1>
              <p>
                Rocket Demo Assistant is your embedded demo copilot and structured evaluation engine
                — built directly into evaluagent and Gong.
              </p>
              <div className="cta-row">
                <a
                  className="btn primary"
                  href="#access"
                  onClick={() => track('hero_primary_click', { cta: 'Get Access' })}
                >
                  Get Access
                </a>
                <a
                  className="btn secondary"
                  href="#how"
                  onClick={() => track('hero_secondary_click', { cta: 'See How It Works' })}
                >
                  See How It Works
                </a>
              </div>
              <div className="hero-meta">
                <MetaCard title="Embedded" text="Chrome side-panel workflow" />
                <MetaCard title="Retrieval-First" text="Knowledge-base grounded output" />
                <MetaCard title="Scored" text="Framework-driven evaluation" />
              </div>
            </div>

            <div className="mock-panel reveal">
              <div className="mock-head">
                <div className="mock-badge">
                  <span className="dot" /> Rocket
                </div>
                <div className="mock-tabs">
                  <span className="chip active">Chat</span>
                  <span className="chip">Evaluate</span>
                </div>
              </div>
              <div className="mock-body">
                <div className="bubble user">
                  How should I position Workforce Management to an operations leader?
                </div>
                <div className="bubble assistant">
                  <strong>TL;DR:</strong> Position around forecast accuracy, schedule adherence, and
                  queue stability.
                  <blockquote>
                    “For operations, evaluagent gives your team predictable staffing decisions with
                    less reactive firefighting.”
                  </blockquote>
                </div>
                <div className="code-box">
                  Evaluation Theme: Great Demo! · Signal:{' '}
                  <span className="accent-text">Structured Value Framing Active</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="section light">
          <div className="container reveal">
            <span className="eyebrow">What Rocket Is</span>
            <h2>Your Embedded Demo Intelligence Layer</h2>
            <p className="section-intro">
              Rocket lives inside your workflow. It sits in the side panel of evaluagent and Gong,
              giving you real-time support before, during, and after demos.
            </p>
            <p className="section-intro">
              It is not a chatbot. It is not generic AI. It is a structured demo enablement system
              grounded in your actual demo framework and knowledge base.
            </p>
            <div className="feature-grid">
              {whatRocketIs.map((item) => (
                <Card key={item} title={item} />
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="modes">
          <div className="container">
            <span className="eyebrow reveal">Two Core Modes</span>
            <h2 className="reveal">Two Modes. One Mission: Demo Excellence.</h2>
            <div className="mode-grid">
              <article className="mode-card reveal">
                <h3>Mode 1 — Chat (Demo Copilot)</h3>
                <p>
                  Ask structured demo questions and receive deployment-ready talk tracks. Rocket
                  retrieves from your Pinecone knowledge base and formats responses for immediate use.
                </p>
                <ul>
                  <li>Persona-framed positioning</li>
                  <li>Objection handling structures</li>
                  <li>Talk tracks in blockquote format</li>
                  <li>Competitive positioning tables</li>
                  <li>TL;DR + scannable formatting</li>
                  <li>Confidence-first language</li>
                </ul>
                <div className="snippet">
                  <div className="snippet-head">Chat Output Example</div>
                  <div className="snippet-body">
                    <strong>TL;DR:</strong> Lead with measurable outcomes, not feature sequence.
                    <blockquote>
                      “For a VP of Operations, frame this as service-level consistency and lower
                      scheduling variance across teams.”
                    </blockquote>
                  </div>
                </div>
              </article>

              <article className="mode-card reveal">
                <h3>Mode 2 — Evaluate (Demo Assessment Engine)</h3>
                <p>
                  Upload a practice recording or paste a Gong URL. Rocket transcribes, analyses, and
                  scores your demo using the Great Demo! framework.
                </p>
                <ul>
                  <li>Structured three-pass evaluation</li>
                  <li>Delivery quality assessment</li>
                  <li>Value framing analysis</li>
                  <li>Product accuracy validation against knowledge base</li>
                  <li>Evidence-cited transcript feedback</li>
                  <li>Clear coaching priorities</li>
                  <li>Readiness rating (Demo Ready / Progressing / Not Yet Ready)</li>
                </ul>
                <div className="snippet">
                  <div className="snippet-head">Scorecard Preview</div>
                  <div className="snippet-body">
                    <table>
                      <thead>
                        <tr>
                          <th>Dimension</th>
                          <th>Score</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Narrative Flow</td>
                          <td>8.6/10</td>
                          <td>
                            <span className="pill green">Strong</span>
                          </td>
                        </tr>
                        <tr>
                          <td>Value Framing</td>
                          <td>7.4/10</td>
                          <td>
                            <span className="pill yellow">Improve</span>
                          </td>
                        </tr>
                        <tr>
                          <td>Product Accuracy</td>
                          <td>9.1/10</td>
                          <td>
                            <span className="pill green">Verified</span>
                          </td>
                        </tr>
                        <tr>
                          <td>Risk of Overstatement</td>
                          <td>3 flags</td>
                          <td>
                            <span className="pill red">Action Needed</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section light" id="practitioners">
          <div className="container reveal">
            <span className="eyebrow">Built for Practitioners</span>
            <h2>Designed for Demo Professionals</h2>
            <p className="section-intro">
              Rocket assumes competence. It is built for people who already understand demo mechanics
              and need precision, not training wheels.
            </p>
            <div className="card-grid four-col">
              {practitioners.map((item) => (
                <Card key={item} title={item} />
              ))}
            </div>
            <div className="spacer" />
            <div className="value-grid">
              {valueThemes.map((item) => (
                <Card key={item} title={item} />
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="how">
          <div className="container reveal">
            <span className="eyebrow">Technical Overview</span>
            <h2>Architecture That Stays Out of Your Way</h2>
            <p className="section-intro">
              Rocket runs in a Chrome side panel and routes every request through explicit modes:
              <code> chat </code>, <code> evaluate_audio </code>, <code> evaluate_gong </code>, and
              <code> poll</code>. n8n orchestrates webhook workflows, Pinecone handles retrieval,
              OpenAI performs reasoning, and Rocket returns a structured response envelope with
              session-aware memory.
            </p>
            <div className="card-grid">
              {architectureCards.map(([title, text]) => (
                <Card key={title} title={title} body={text} />
              ))}
            </div>
          </div>
        </section>

        <section id="architecture" className="section light">
          <div className="container reveal">
            <span className="eyebrow">System Flow</span>
            <h2>Readable End-to-End Flow</h2>
            <div className="flow" aria-label="Architecture flow diagram">
              <div className="flow-box">User</div>
              <div className="arrow">→</div>
              <div className="flow-box">Rocket (Chrome)</div>
              <div className="arrow">→</div>
              <div className="flow-box">n8n</div>
              <div className="arrow">→</div>
              <div className="flow-box">Pinecone + OpenAI</div>
              <div className="arrow">→</div>
              <div className="flow-box">Structured Response</div>
              <div className="arrow">→</div>
              <div className="flow-box">Rocket UI</div>
            </div>
          </div>
        </section>

        <section className="section" id="governance">
          <div className="container reveal">
            <span className="eyebrow">Accuracy & Governance</span>
            <h2>No Hallucinations. No Guesswork.</h2>
            <p className="section-intro">
              Rocket is retrieval-first. Every product claim is grounded in your knowledge base. If
              documentation cannot be verified, Rocket says so.
            </p>
            <div className="feature-grid">
              {governance.map((item) => (
                <Card key={item} title={item} />
              ))}
            </div>
          </div>
        </section>

        <section className="section light" id="example">
          <div className="container reveal">
            <span className="eyebrow">Example Output</span>
            <h2>See Rocket in Action</h2>
            <div className="example-wrap">
              <div className="example-head">
                <strong>Evaluation Output · Demo Session: EA-OPS-042</strong>
                <span className="pill yellow">Progressing</span>
              </div>
              <div className="example-body">
                <div>
                  <strong>Summary of Demo Quality</strong>
                  <p>
                    The presenter kept clear narrative control and mapped capabilities to operational
                    outcomes. The middle section drifted into feature sequence before re-anchoring on
                    business impact.
                  </p>
                </div>
                <div>
                  <strong>Scorecard</strong>
                  <table>
                    <thead>
                      <tr>
                        <th>Dimension</th>
                        <th>Result</th>
                        <th>Evidence</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Problem Framing</td>
                        <td>8.8 / 10</td>
                        <td>Strong opening with baseline operational pain</td>
                        <td>
                          <span className="pill green">Green</span>
                        </td>
                      </tr>
                      <tr>
                        <td>Value Narrative</td>
                        <td>7.2 / 10</td>
                        <td>Value language dropped during feature walkthrough</td>
                        <td>
                          <span className="pill yellow">Yellow</span>
                        </td>
                      </tr>
                      <tr>
                        <td>Product Accuracy</td>
                        <td>8.9 / 10</td>
                        <td>1 statement flagged as not verified</td>
                        <td>
                          <span className="pill yellow">Yellow</span>
                        </td>
                      </tr>
                      <tr>
                        <td>Close & Next Steps</td>
                        <td>6.6 / 10</td>
                        <td>Mutual action plan lacked timeline commitment</td>
                        <td>
                          <span className="pill red">Red</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="code-box">
                  <strong>Accuracy Against Knowledge Base</strong>
                  <br />Verified: “Workforce adherence trend views are available in supervisor
                  dashboards.”
                  <br />Not Verified: “Automated scheduling for all channels without admin
                  configuration.”
                  <br />Action: Replace with verified configuration scope from product documentation.
                </div>
                <div>
                  <strong>Top 3 Coaching Priorities</strong>
                  <ol className="coaching">
                    <li>Re-anchor each feature to quantified business impact within 30 seconds.</li>
                    <li>Use explicit transition language between discovery pain and product proof.</li>
                    <li>Close with a dated mutual action plan and confirmation question.</li>
                  </ol>
                </div>
                <div>
                  <strong>Overall Readiness Rating:</strong>{' '}
                  <span className="pill yellow">Progressing</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="impact">
          <div className="container reveal">
            <span className="eyebrow">Why It Matters</span>
            <h2>Demo Quality Is Architecture, Not Talent</h2>
            <p className="section-intro">
              Most demo inconsistency is structural. Rocket enforces demo discipline at scale.
            </p>
            <div className="card-grid five-col">
              {impact.map((item) => (
                <Card key={item} title={item} />
              ))}
            </div>
          </div>
        </section>

        <section className="section light" id="access">
          <div className="container reveal">
            <span className="eyebrow">Internal Use</span>
            <h2>Built for Internal Enablement</h2>
            <div className="feature-grid">
              {internalUse.map((item) => (
                <Card key={item} title={item} />
              ))}
            </div>

            <div className="spacer-lg" />

            <div className="cta-band">
              <div>
                <h2>Upgrade Your Demo Standard</h2>
                <p>Embed discipline. Remove guesswork. Deliver with confidence.</p>
              </div>
              <div className="cta-row">
                <a
                  className="btn dark"
                  href="#top"
                  onClick={() => track('final_primary_click', { cta: 'Request Internal Access' })}
                >
                  Request Internal Access
                </a>
                <a
                  className="btn ghost"
                  href="mailto:enablement@evaluagent.com"
                  onClick={() => track('final_secondary_click', { cta: 'Contact Enablement' })}
                >
                  Contact Enablement
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;

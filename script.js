:root {
  --bg: #060b14;
  --panel: #0c1424;
  --border: #1e2d4a;
  --cyan: #00e5ff;
  --amber: #ffb300;
  --green: #00e676;
  --text: #e2e8f0;
  --muted: #94a3b8;
  --mono: 'JetBrains Mono', monospace;
  --sans: 'Inter', sans-serif;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: var(--bg);
  color: var(--text);
  font-family: var(--sans);
  line-height: 1.6;
  overflow-x: hidden;
}

/* Faint Oscilloscope Graticule Grid */
.grid-overlay {
  position: fixed;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(0, 229, 255, 0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(0, 229, 255, 0.04) 1px, transparent 1px);
  background-size: 40px 40px;
  pointer-events: none;
  z-index: -1;
}

.cyan { color: var(--cyan); }
.amber { color: var(--amber); }

/* Top Navigation */
.topbar {
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 5%;
  background: rgba(6, 11, 20, 0.9);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--border);
  font-family: var(--mono);
  font-size: 0.85rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-weight: 700;
  color: var(--cyan);
}

.status-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--green);
  box-shadow: 0 0 8px var(--green);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
}

.topbar nav {
  display: flex;
  gap: 1.5rem;
}

.topbar nav a {
  color: var(--muted);
  text-decoration: none;
  transition: color 0.2s;
}

.topbar nav a:hover {
  color: var(--cyan);
}

/* Hero Section */
.hero {
  position: relative;
  min-height: 88vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem 5%;
  border-bottom: 1px solid var(--border);
}

#scopeCanvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.35;
  pointer-events: none;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 850px;
  width: 100%;
}

.scope-badge {
  display: inline-block;
  font-family: var(--mono);
  font-size: 0.78rem;
  color: var(--amber);
  background: rgba(255, 179, 0, 0.1);
  border: 1px solid rgba(255, 179, 0, 0.35);
  padding: 0.3rem 0.75rem;
  border-radius: 4px;
  margin-bottom: 1.2rem;
}

.hero h1 {
  font-family: var(--mono);
  font-size: clamp(2.2rem, 5vw, 3.6rem);
  margin-bottom: 0.8rem;
}

.subtitle {
  color: var(--muted);
  font-size: 1.05rem;
  max-width: 680px;
  margin-bottom: 1.8rem;
}

.scope-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 2rem;
}

.wave-btn, .cta-btn, .filter-btn, .inspect-btn {
  font-family: var(--mono);
  font-size: 0.82rem;
  padding: 0.6rem 1.1rem;
  border-radius: 4px;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.2s;
}

.wave-btn, .filter-btn {
  background: var(--panel);
  color: var(--text);
  border: 1px solid var(--border);
}

.wave-btn.active, .wave-btn:hover, .filter-btn.active, .filter-btn:hover {
  border-color: var(--cyan);
  color: var(--cyan);
  box-shadow: 0 0 12px rgba(0, 229, 255, 0.2);
}

.cta-btn {
  background: var(--cyan);
  color: #04101a;
  font-weight: 700;
  border: 1px solid var(--cyan);
}

.cta-btn:hover {
  background: #4df0ff;
}

/* Interactive Terminal */
.terminal-box {
  background: rgba(8, 13, 24, 0.92);
  border: 1px solid var(--border);
  border-radius: 6px;
  font-family: var(--mono);
  font-size: 0.85rem;
  overflow: hidden;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5);
}

.terminal-header {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 1rem;
  background: #101b30;
  border-bottom: 1px solid var(--border);
  color: var(--muted);
  font-size: 0.75rem;
}

.terminal-output {
  padding: 0.9rem 1rem;
  min-height: 75px;
  max-height: 160px;
  overflow-y: auto;
  color: #cbd5e1;
}

.terminal-output div {
  margin-bottom: 0.35rem;
}

.terminal-quick {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  padding: 0.4rem 1rem;
  background: #09101d;
  border-top: 1px solid var(--border);
}

.terminal-quick button {
  background: transparent;
  border: 1px solid var(--border);
  color: var(--cyan);
  font-family: var(--mono);
  font-size: 0.75rem;
  padding: 0.2rem 0.55rem;
  border-radius: 3px;
  cursor: pointer;
}

.terminal-quick button:hover {
  background: rgba(0, 229, 255, 0.12);
}

.terminal-input-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1rem;
  border-top: 1px solid var(--border);
}

.prompt {
  color: var(--green);
}

#termInput {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: var(--text);
  font-family: var(--mono);
  font-size: 0.85rem;
}

/* Sections & Cards */
.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 4.5rem 5%;
}

.section-header {
  margin-bottom: 2rem;
}

.channel-tag {
  font-family: var(--mono);
  font-size: 0.78rem;
  color: var(--cyan);
  letter-spacing: 1px;
}

.section-header h2 {
  font-family: var(--mono);
  font-size: 1.8rem;
  margin-top: 0.25rem;
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 2rem;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 1.5rem;
}

.project-card {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 6px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s, border-color 0.2s;
}

.project-card:hover {
  transform: translateY(-4px);
  border-color: var(--cyan);
}

.card-header {
  display: flex;
  justify-content: space-between;
  padding: 0.6rem 1rem;
  background: #09101d;
  border-bottom: 1px solid var(--border);
  font-family: var(--mono);
  font-size: 0.75rem;
  color: var(--cyan);
}

.freq {
  color: var(--amber);
}

.img-wrapper {
  height: 200px;
  overflow: hidden;
  background: #050911;
}

.img-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.project-card:hover .img-wrapper img {
  transform: scale(1.04);
}

.card-placeholder {
  height: 200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at center, #11223d 0%, #070d18 100%);
  font-family: var(--mono);
  font-size: 0.8rem;
  color: var(--cyan);
  text-align: center;
  padding: 1rem;
}

.placeholder-wave {
  font-size: 1.1rem;
  color: var(--amber);
  margin-bottom: 0.5rem;
}

.card-body {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.card-body h3 {
  font-family: var(--mono);
  font-size: 1.1rem;
  margin-bottom: 0.6rem;
}

.card-body p {
  color: var(--muted);
  font-size: 0.9rem;
  margin-bottom: 1rem;
  flex: 1;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 1rem;
}

.tags span {
  font-family: var(--mono);
  font-size: 0.72rem;
  padding: 0.2rem 0.5rem;
  background: rgba(0, 229, 255, 0.08);
  border: 1px solid rgba(0, 229, 255, 0.25);
  border-radius: 3px;
  color: var(--cyan);
}

.inspect-btn {
  width: 100%;
  background: transparent;
  color: var(--amber);
  border: 1px solid rgba(255, 179, 0, 0.4);
}

.inspect-btn:hover {
  background: rgba(255, 179, 0, 0.12);
}

/* Specs & Timeline */
.specs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.spec-box {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 1.4rem;
}

.spec-box h3 {
  font-family: var(--mono);
  font-size: 0.95rem;
  color: var(--amber);
  margin-bottom: 0.9rem;
}

.spec-box ul {
  list-style: none;
  color: var(--muted);
  font-size: 0.9rem;
}

.spec-box li {
  padding: 0.35rem 0;
  border-bottom: 1px dashed rgba(30, 45, 74, 0.7);
}

.timeline {
  border-left: 2px solid var(--cyan);
  padding-left: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.log-entry {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.timestamp {
  font-family: var(--mono);
  font-size: 0.8rem;
  color: var(--amber);
}

.footer {
  border-top: 1px solid var(--border);
  text-align: center;
}

.contact-links {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1.5rem;
}

/* Modal */
.modal {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(3, 7, 14, 0.85);
  z-index: 100;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.modal-content {
  background: var(--panel);
  border: 1px solid var(--cyan);
  border-radius: 6px;
  max-width: 720px;
  width: 100%;
  max-height: 88vh;
  overflow-y: auto;
  padding: 1.75rem;
  position: relative;
}

.close-modal {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text);
  padding: 0.25rem 0.6rem;
  cursor: pointer;
  font-family: var(--mono);
}

.modal-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
  margin: 1rem 0;
}

.modal-gallery img {
  width: 100%;
  border-radius: 4px;
  border: 1px solid var(--border);
}

@media (max-width: 640px) {
  .topbar nav { display: none; }
}
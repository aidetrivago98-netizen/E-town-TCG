import { BookOpen, Layers3, Settings, Swords } from "lucide-react";

export default function App() {
  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-mark">E</div>
        <div className="brand-copy">
          <span className="eyebrow">TRADING CARD GAME</span>
          <h1>E-Town <span>TCG</span></h1>
        </div>
        <div className="topbar-status"><span className="status-dot" /> CLIENT-PROTOTYP</div>
      </header>

      <section className="welcome-panel">
        <div className="welcome-copy">
          <span className="eyebrow purple">WILLKOMMEN IN DER ARENA</span>
          <h2>Dein Spiel.<br /><span>Deine Welt.</span></h2>
          <p>Der erste Schritt zum eigenen E-Town TCG Online-Client. Hier entsteht die Plattform für Karten, Decks und Duelle.</p>
          <div className="coming-soon"><span /> SPIELFELD IN ENTWICKLUNG</div>
        </div>
        <div className="sigil" aria-hidden="true">
          <div className="sigil-ring"><Swords size={54} strokeWidth={1.1} /></div>
          <span className="sigil-caption">EVOLUTION</span>
        </div>
      </section>

      <section className="feature-grid" aria-label="Projektbereiche">
        <article className="feature-card">
          <div className="feature-icon"><Swords size={21} /></div>
          <span className="eyebrow">01 / DUELL</span>
          <h3>Online spielen</h3>
          <p>Das digitale Spielfeld und die Duelllogik werden hier aufgebaut.</p>
          <span className="feature-state">GEPLANT</span>
        </article>
        <article className="feature-card">
          <div className="feature-icon"><Layers3 size={21} /></div>
          <span className="eyebrow">02 / DECKS</span>
          <h3>Deckbuilder</h3>
          <p>Karten sammeln, Decks zusammenstellen und Regeln prüfen.</p>
          <span className="feature-state">GEPLANT</span>
        </article>
        <article className="feature-card">
          <div className="feature-icon"><BookOpen size={21} /></div>
          <span className="eyebrow">03 / SAMMLUNG</span>
          <h3>Kartenbibliothek</h3>
          <p>Alle E-Town-Karten mit Illustrationen und Effekten verwalten.</p>
          <span className="feature-state">GEPLANT</span>
        </article>
        <article className="feature-card">
          <div className="feature-icon"><Settings size={21} /></div>
          <span className="eyebrow">04 / SYSTEM</span>
          <h3>Regel-Engine</h3>
          <p>Die offiziellen Spielregeln Schritt für Schritt automatisieren.</p>
          <span className="feature-state">GEPLANT</span>
        </article>
      </section>

      <footer className="footer">
        <span>E-TOWN TCG ONLINE</span>
        <span>VERSION 0.1.0 · ENTWICKLUNG</span>
      </footer>
    </main>
  );
}
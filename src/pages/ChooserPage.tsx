import { HashLink } from '../components/HashLink'
import { identity, proofPoints } from '../data/content'

export function ChooserPage() {
  return (
    <div className="chooser site-interactive">
      <div className="chooser-shell">
        <p className="chooser-kicker">Yaxay Gajjar · two portfolio versions</p>
        <h1>Same record. Two ways of showing the work.</h1>
        <p className="chooser-lede">
          Both versions use the same verified career facts, systems, and contact details. One is a measured
          systems portfolio. The other is a case-study studio. Open either, then switch from the header.
        </p>
        <div className="chooser-grid">
          <HashLink to="/proof" className="chooser-card proof">
            <p className="chooser-kicker">Version A · Proof</p>
            <h2>Measured systems portfolio</h2>
            <p>
              Dark grid, proof numbers, architecture cards, and a resume that reads like an engineering case
              file. Built for a CHRO whose work has to hold under audit.
            </p>
            <div className="chooser-preview">
              <div className="chooser-metrics">
                {proofPoints.map((item) => (
                  <span key={item.label}>
                    <strong>{item.value}</strong>
                    {item.label}
                  </span>
                ))}
              </div>
              <span className="chooser-cta">Open Proof version</span>
            </div>
          </HashLink>

          <HashLink to="/studio" className="chooser-card studio">
            <p className="chooser-kicker">Version B · Studio</p>
            <h2>Case-study studio</h2>
            <p>
              Black canvas, lime display type, portrait hero, selected-work stories, and a how-I-work
              sequence. Built to walk a reader through each HR system.
            </p>
            <div className="chooser-preview">
              <div className="chooser-studio-name">
                Yaxay
                <br />
                Gajjar.
              </div>
              <span className="chooser-cta">Open Studio version</span>
            </div>
          </HashLink>
        </div>
        <p className="chooser-lede" style={{ marginTop: 28 }}>
          {identity.location} · {identity.emails.chro}
        </p>
      </div>
    </div>
  )
}

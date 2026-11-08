import { Fingerprint, ScanLine, ShieldCheck, WifiOff, Database } from 'lucide-react';
import './ProjectPreview.css';

/**
 * Illustrative UI previews for each project (built in HTML/CSS).
 * These visualise each project's idea — they are NOT real screenshots and
 * use sample values only. The window label says so.
 */
function SqccPreview() {
  const rows = [
    ['SHP-0001', 'Cereal import', 'Passed', 'ok'],
    ['SHP-0002', 'Pharma batch', 'Approval', 'info'],
    ['SHP-0003', 'Cooking oil', 'Lab test', 'warn'],
  ];
  return (
    <div className="pv-sqcc">
      <div className="pv-stats">
        {[['Registered', '—'], ['Inspected', '—'], ['Pending', '—']].map(([k, v]) => (
          <div key={k} className="pv-stat"><span className="mono">{k}</span><strong>{v}</strong></div>
        ))}
      </div>
      <div className="pv-flow mono">
        {['Register', 'Docs', 'Inspect', 'Lab', 'Approve', 'QR'].map((s, i) => (
          <span key={s} className={i < 4 ? 'done' : ''}>{s}</span>
        ))}
      </div>
      <ul className="pv-rows">
        {rows.map(([id, name, st, tone]) => (
          <li key={id}><span className="mono">{id}</span><span>{name}</span><em className={`pv-pill pv-pill--${tone}`}>{st}</em></li>
        ))}
      </ul>
    </div>
  );
}

function AnprPreview() {
  return (
    <div className="pv-anpr">
      <div className="pv-cam">
        <div className="pv-cam__grid" />
        <div className="pv-plate">
          <span className="pv-plate__corner tl" /><span className="pv-plate__corner tr" />
          <span className="pv-plate__corner bl" /><span className="pv-plate__corner br" />
          <span className="pv-plate__text">SL · 00000 · A</span>
        </div>
        <div className="pv-scan" />
        <span className="pv-cam__tag mono"><ScanLine size={12} /> plate detected</span>
      </div>
      <div className="pv-pipeline mono">
        <span>Image</span><i>→</i><span>YOLOv8</span><i>→</i><span>Crop</span><i>→</i><span className="hl">OCR</span>
      </div>
    </div>
  );
}

function BrvmsPreview() {
  return (
    <div className="pv-brvms">
      <div className="pv-finger">
        <Fingerprint size={64} strokeWidth={1.2} />
        <div className="pv-finger__scan" />
      </div>
      <ul className="pv-steps mono">
        <li><ShieldCheck size={14} /> Enrol employee</li>
        <li><Fingerprint size={14} /> Verify identity</li>
        <li><WifiOff size={14} /> Works offline</li>
        <li><Database size={14} /> Sync to central DB</li>
      </ul>
    </div>
  );
}

function FitnessPreview() {
  const bars = [40, 65, 52, 80, 58, 90, 70];
  return (
    <div className="pv-fit">
      <div className="pv-fit__head mono"><span>Weekly activity</span><span className="hl">Sample</span></div>
      <div className="pv-bars">
        {bars.map((h, i) => (
          <div key={i} className="pv-bar" style={{ '--h': `${h}%`, '--d': `${i * 60}ms` }}>
            <span className="mono">{'MTWTFSS'[i]}</span>
          </div>
        ))}
      </div>
      <div className="pv-fit__foot mono"><span>Responsive</span><span>Mobile · Tablet · Desktop</span></div>
    </div>
  );
}

const PREVIEWS = { sqcc: SqccPreview, anpr: AnprPreview, brvms: BrvmsPreview, fitness: FitnessPreview };

export default function ProjectPreview({ type, title }) {
  const Body = PREVIEWS[type] ?? SqccPreview;
  return (
    <div className="pv-window" role="img" aria-label={`Illustrative interface preview for ${title}`}>
      <div className="pv-window__bar">
        <span className="pv-dots"><i /><i /><i /></span>
        <span className="mono pv-window__label">illustrative preview · sample data</span>
      </div>
      <div className="pv-window__body"><Body /></div>
    </div>
  );
}

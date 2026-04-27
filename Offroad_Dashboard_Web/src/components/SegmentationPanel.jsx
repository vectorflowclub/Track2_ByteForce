import { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { CLASSES } from '../mockData';

const VIEWS = ['Colored Mask', 'Raw Index', 'Confidence Map'];

export default function SegmentationPanel({ selected, activeClasses }) {
  const [view, setView] = useState(0);

  if (!selected) {
    return (
      <div className="seg-panel glass-panel flex-center" style={{ minHeight: 340 }}>
        <p style={{ color: 'var(--text-secondary)' }}>Select an image to view segmentation output</p>
      </div>
    );
  }

  return (
    <div className="seg-panel">
      {/* Toggle */}
      <div className="panel-header flex-between">
        <h2 className="panel-title">Segmentation Output</h2>
        <div className="toggle-group">
          {VIEWS.map((v, i) => (
            <button
              key={i}
              className={`toggle-btn ${view === i ? 'active' : ''}`}
              onClick={() => setView(i)}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="seg-content">
        {/* Simulated output canvas */}
        <div className="seg-canvas glass-panel">
          <SegCanvas
            view={view}
            distribution={selected.distribution}
            activeClasses={activeClasses}
          />
          <div className="seg-badge">{VIEWS[view]}</div>
        </div>

        {/* Distribution pie */}
        <div className="seg-side">
          <p className="section-label">Class Distribution</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={selected.distribution}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={2}
                dataKey="value"
              >
                {selected.distribution.map((entry, i) => (
                  <Cell key={i} fill={entry.color} opacity={
                    activeClasses.size === 0 || activeClasses.has(entry.name) ? 1 : 0.2
                  } />
                ))}
              </Pie>
              <Tooltip
                formatter={(v) => `${v}%`}
                contentStyle={{ background: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }}
                labelStyle={{ color: '#fff' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="dist-list">
            {selected.distribution.map((d, i) => (
              <div key={i} className="dist-row">
                <span className="dist-dot" style={{ background: d.color }} />
                <span className="dist-name">{d.name}</span>
                <span className="dist-pct">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Simulated segmentation canvas using CSS gradients
function SegCanvas({ view, distribution, activeClasses }) {
  if (view === 2) {
    // Confidence heatmap — red = uncertain, green = confident
    return (
      <div className="canvas-sim confidence-map">
        <div className="conf-legend">
          <span style={{ color: '#10b981' }}>● High confidence</span>
          <span style={{ color: '#f59e0b' }}>● Medium</span>
          <span style={{ color: '#f43f5e' }}>● Uncertain</span>
        </div>
        <div className="conf-grid">
          {CONF_CELLS.map((cell, i) => (
            <div
              key={i}
              className="conf-cell"
              style={{ background: confColor(cell), opacity: 0.85 }}
              title={`Confidence: ${(cell * 100).toFixed(0)}%`}
            />
          ))}
        </div>
        <p className="conf-note">
          Low-confidence zones (red) correspond to Dry Grass ↔ Landscape boundary
        </p>
      </div>
    );
  }

  if (view === 1) {
    // Raw index mask — grayscale blocks
    return (
      <div className="canvas-sim index-map">
        <div className="index-grid">
          {distribution.map((d, i) => {
            const cls = CLASSES.find(c => c.name === d.name);
            const active = activeClasses.size === 0 || activeClasses.has(d.name);
            return (
              <div
                key={i}
                className="index-block"
                style={{
                  flex: d.value,
                  background: `hsl(0,0%,${(cls?.id ?? 0) * 8}%)`,
                  opacity: active ? 1 : 0.15,
                  border: '1px solid rgba(255,255,255,0.05)',
                }}
              >
                <span className="index-label">{cls?.id ?? 0}</span>
              </div>
            );
          })}
        </div>
        <p className="conf-note">Raw class index values (0–10) as output by the model</p>
      </div>
    );
  }

  // Colored mask
  return (
    <div className="canvas-sim colored-map">
      <div className="color-blocks">
        {distribution.map((d, i) => {
          const active = activeClasses.size === 0 || activeClasses.has(d.name);
          return (
            <div
              key={i}
              className="color-block"
              style={{
                flex: d.value,
                background: d.color,
                opacity: active ? 0.9 : 0.08,
                transition: 'opacity 0.3s ease',
              }}
            >
              {active && d.value > 8 && (
                <span className="color-block-label">{d.name}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function confColor(v) {
  if (v > 0.75) return `rgba(16,185,129,${v})`;
  if (v > 0.45) return `rgba(245,158,11,${v + 0.2})`;
  return `rgba(244,63,94,${0.9 - v})`;
}

// Pre-generated confidence grid (8×6 = 48 cells)
const CONF_CELLS = [
  0.92,0.88,0.85,0.90,0.87,0.91,0.89,0.93,
  0.86,0.80,0.72,0.65,0.60,0.78,0.84,0.88,
  0.75,0.55,0.38,0.32,0.41,0.58,0.72,0.80,
  0.70,0.42,0.28,0.22,0.35,0.48,0.65,0.75,
  0.78,0.60,0.45,0.40,0.52,0.62,0.74,0.82,
  0.88,0.82,0.78,0.75,0.80,0.85,0.88,0.91,
];

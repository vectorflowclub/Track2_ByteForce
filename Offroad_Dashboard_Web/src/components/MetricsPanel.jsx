import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  Cell, ReferenceLine, Legend,
} from 'recharts';
import { METRICS_DATA, CLASSES, CONFUSION_MATRIX } from '../mockData';

const CLASS_NAMES = CLASSES.filter(c => c.id > 0).map(c => c.name);
const mIoU = (METRICS_DATA.reduce((s, d) => s + d.iou, 0) / METRICS_DATA.length).toFixed(3);
const baselineMiou = (METRICS_DATA.reduce((s, d) => s + d.baseline, 0) / METRICS_DATA.length).toFixed(3);

export default function MetricsPanel() {
  const chartData = METRICS_DATA.map(d => {
    const cls = CLASSES.find(c => c.name === d.name);
    return { ...d, color: cls?.color ?? '#888' };
  });

  return (
    <div className="metrics-panel">
      {/* Summary chips */}
      <div className="metrics-summary">
        <div className="metric-chip glass-panel">
          <span className="metric-chip-label">Our mIoU</span>
          <span className="metric-chip-val text-gradient-amber">{mIoU}</span>
        </div>
        <div className="metric-chip glass-panel">
          <span className="metric-chip-label">Baseline mIoU</span>
          <span className="metric-chip-val" style={{ color: 'var(--text-secondary)' }}>{baselineMiou}</span>
        </div>
        <div className="metric-chip glass-panel">
          <span className="metric-chip-label">Improvement</span>
          <span className="metric-chip-val text-gradient-cyan">
            +{((mIoU - baselineMiou) * 100).toFixed(1)}%
          </span>
        </div>
        <div className="metric-chip glass-panel">
          <span className="metric-chip-label">Pixel Accuracy</span>
          <span className="metric-chip-val" style={{ color: '#10b981' }}>78.4%</span>
        </div>
      </div>

      {/* Per-class IoU bar chart */}
      <div className="glass-panel" style={{ padding: '20px 16px' }}>
        <p className="section-label" style={{ marginBottom: 12 }}>Per-Class IoU — Ours vs Baseline</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData} barGap={2} barCategoryGap="25%">
            <XAxis
              dataKey="name"
              tick={{ fill: '#a0a0a0', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              interval={0}
              angle={-30}
              textAnchor="end"
              height={55}
            />
            <YAxis
              domain={[0, 1]}
              tick={{ fill: '#a0a0a0', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={v => v.toFixed(1)}
            />
            <Tooltip
              contentStyle={{ background: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }}
              labelStyle={{ color: '#fff', fontWeight: 600 }}
              formatter={(v, name) => [v.toFixed(3), name === 'iou' ? 'Our IoU' : 'Baseline IoU']}
            />
            <ReferenceLine y={parseFloat(mIoU)} stroke="rgba(245,158,11,0.5)" strokeDasharray="4 4" />
            <Bar dataKey="baseline" name="baseline" radius={[3, 3, 0, 0]} fill="rgba(255,255,255,0.12)" />
            <Bar dataKey="iou" name="iou" radius={[3, 3, 0, 0]}>
              {chartData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Confusion matrix heatmap */}
      <div className="glass-panel" style={{ padding: '20px 16px' }}>
        <p className="section-label" style={{ marginBottom: 4 }}>Confusion Hotspot Matrix</p>
        <p style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 12 }}>
          Rows = Ground Truth · Cols = Predicted · Darker = more confusion
        </p>
        <ConfusionMatrix />
      </div>
    </div>
  );
}

function ConfusionMatrix() {
  const labels = CLASS_NAMES;
  // Use rows 1–10 and cols 1–10 (skip background)
  const matrix = CONFUSION_MATRIX.slice(1).map(row => row.slice(1));

  return (
    <div className="conf-matrix-wrap">
      {/* Column headers */}
      <div className="conf-matrix-grid" style={{ gridTemplateColumns: `60px repeat(${labels.length}, 1fr)` }}>
        <div />
        {labels.map((l, i) => (
          <div key={i} className="conf-matrix-header">{l.slice(0, 4)}</div>
        ))}
        {matrix.map((row, ri) => (
          <>
            <div key={`row-${ri}`} className="conf-matrix-row-label">{labels[ri].slice(0, 8)}</div>
            {row.map((val, ci) => (
              <div
                key={`${ri}-${ci}`}
                className="conf-matrix-cell"
                style={{
                  background: ri === ci
                    ? `rgba(16,185,129,${val * 0.9})`
                    : `rgba(244,63,94,${val * 2.5})`,
                  opacity: 0.85 + val * 0.15,
                }}
                title={`GT: ${labels[ri]} → Pred: ${labels[ci]}: ${(val * 100).toFixed(0)}%`}
              />
            ))}
          </>
        ))}
      </div>
    </div>
  );
}

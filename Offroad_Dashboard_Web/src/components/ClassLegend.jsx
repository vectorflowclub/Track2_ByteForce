import { CLASSES } from '../mockData';

export default function ClassLegend({ activeClasses, onToggle }) {
  return (
    <div className="legend-panel glass-panel">
      <div className="panel-header flex-between">
        <h2 className="panel-title">Class Legend</h2>
        {activeClasses.size > 0 && (
          <button className="btn-ghost" onClick={() => onToggle(null)}>
            Clear filter
          </button>
        )}
      </div>
      <p className="section-label" style={{ marginBottom: 12 }}>
        Click a class to isolate it in the segmentation view
      </p>
      <div className="legend-list">
        {CLASSES.filter(c => c.id > 0).map(cls => {
          const isActive = activeClasses.size === 0 || activeClasses.has(cls.name);
          return (
            <button
              key={cls.id}
              className={`legend-item ${!isActive ? 'dimmed' : ''}`}
              onClick={() => onToggle(cls.name)}
            >
              <span className="legend-dot" style={{ background: cls.color }} />
              <span className="legend-name">{cls.name}</span>
              <div className="legend-bar-wrap">
                <div
                  className="legend-bar"
                  style={{
                    width: `${(cls.frequency / 31) * 100}%`,
                    background: cls.color,
                    opacity: isActive ? 0.7 : 0.2,
                  }}
                />
              </div>
              <span className="legend-freq">{cls.frequency}%</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

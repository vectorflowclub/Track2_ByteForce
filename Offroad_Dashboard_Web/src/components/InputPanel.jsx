import { useState } from 'react';
import { Upload, Shuffle, FileImage, Clock, Maximize2 } from 'lucide-react';
import { SAMPLE_IMAGES } from '../mockData';

export default function InputPanel({ selected, onSelect }) {
  const [dragging, setDragging] = useState(false);

  const handleRandom = () => {
    const others = SAMPLE_IMAGES.filter(s => s.id !== selected?.id);
    onSelect(others[Math.floor(Math.random() * others.length)]);
  };

  const diffColor = (d) => d > 0.7 ? '#f43f5e' : d > 0.5 ? '#f59e0b' : '#10b981';
  const diffLabel = (d) => d > 0.7 ? 'High' : d > 0.5 ? 'Medium' : 'Low';

  return (
    <div className="input-panel">
      <div className="panel-header flex-between">
        <h2 className="panel-title">Input Image</h2>
        <button className="btn-ghost" onClick={handleRandom}>
          <Shuffle size={14} /> Randomize
        </button>
      </div>

      {/* Sample thumbnails */}
      <div className="sample-grid">
        {SAMPLE_IMAGES.map(img => (
          <button
            key={img.id}
            className={`sample-thumb ${selected?.id === img.id ? 'active' : ''}`}
            onClick={() => onSelect(img)}
          >
            <div className="thumb-img" style={{ background: thumbGradient(img.id) }}>
              <FileImage size={20} />
            </div>
            <span className="thumb-label">{img.name.split('—')[0].trim()}</span>
            <span
              className="thumb-diff"
              style={{ color: diffColor(img.difficulty) }}
            >
              {diffLabel(img.difficulty)}
            </span>
          </button>
        ))}
      </div>

      {/* Upload zone */}
      <div
        className={`upload-zone ${dragging ? 'dragging' : ''}`}
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => { e.preventDefault(); setDragging(false); }}
      >
        <Upload size={24} />
        <span>Drop an image or click to upload</span>
        <span className="upload-sub">PNG, JPG — 1280×720 recommended</span>
      </div>

      {/* Metadata */}
      {selected && (
        <div className="meta-card glass-panel">
          <p className="section-label">Image Metadata</p>
          <div className="meta-row">
            <Maximize2 size={13} />
            <span>Resolution</span>
            <span className="meta-val">{selected.resolution}</span>
          </div>
          <div className="meta-row">
            <Clock size={13} />
            <span>Est. inference</span>
            <span className="meta-val">{selected.inferenceMs} ms</span>
          </div>
          <div className="meta-row">
            <FileImage size={13} />
            <span>Difficulty</span>
            <span className="meta-val" style={{ color: diffColor(selected.difficulty) }}>
              {diffLabel(selected.difficulty)} ({(selected.difficulty * 100).toFixed(0)}%)
            </span>
          </div>
          <p className="meta-desc">{selected.description}</p>
        </div>
      )}
    </div>
  );
}

function thumbGradient(id) {
  const gradients = [
    'linear-gradient(135deg, #d4c5a9 0%, #f59e0b 60%, #38bdf8 100%)',
    'linear-gradient(135deg, #38bdf8 0%, #10b981 40%, #ec4899 100%)',
    'linear-gradient(135deg, #10b981 0%, #34d399 50%, #38bdf8 100%)',
    'linear-gradient(135deg, #38bdf8 0%, #d4c5a9 60%, #a8a29e 100%)',
  ];
  return gradients[(id - 1) % gradients.length];
}

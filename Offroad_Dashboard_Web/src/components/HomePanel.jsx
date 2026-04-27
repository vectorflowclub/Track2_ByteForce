import { useEffect, useState } from 'react';
import { Cpu, Zap, Layers } from 'lucide-react';

const PIPELINE_STEPS = [
  { label: 'RGB Image',         sub: '1280×720 input'       },
  { label: 'DINOv2 Backbone',   sub: 'ViT-B/14 frozen'      },
  { label: 'Multi-Scale Fusion',sub: 'Layers 4 · 8 · 12'    },
  { label: 'FPN Decoder',       sub: 'Progressive upsample' },
  { label: 'Pixel Labels',      sub: '11 terrain classes'   },
];

export default function HomePanel() {
  const [maskVisible, setMaskVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  // Hero mask fade in/out loop
  useEffect(() => {
    const id = setInterval(() => setMaskVisible(v => !v), 2200);
    return () => clearInterval(id);
  }, []);

  // Pipeline step highlight loop
  useEffect(() => {
    const id = setInterval(() => setActiveStep(s => (s + 1) % PIPELINE_STEPS.length), 900);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="home-panel">
      {/* Hero */}
      <div className="hero-container">
        <div className="hero-img-wrap">
          <div className="hero-base" />
          <div className={`hero-mask ${maskVisible ? 'visible' : ''}`} />
          <div className="hero-label">{maskVisible ? 'Segmentation Mask' : 'RGB Input'}</div>
        </div>
        <div className="hero-text">
          <h1 className="hero-title">
            <span className="text-gradient-amber">OffRoad</span> Terrain AI
          </h1>
          <p className="hero-sub">Pixel-level desert terrain understanding for autonomous systems</p>
          <div className="stat-row">
            <div className="stat-chip">
              <Zap size={14} />
              <span>~0.3s inference</span>
            </div>
            <div className="stat-chip">
              <Layers size={14} />
              <span>11 terrain classes</span>
            </div>
            <div className="stat-chip">
              <Cpu size={14} />
              <span>DINOv2 backbone</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pipeline diagram */}
      <div className="pipeline-wrap glass-panel">
        <p className="section-label">Architecture Pipeline</p>
        <div className="pipeline-steps">
          {PIPELINE_STEPS.map((step, i) => (
            <div key={i} className="pipeline-item">
              <div className={`pipeline-node ${activeStep === i ? 'active' : ''}`}>
                <span className="pipeline-num">{i + 1}</span>
              </div>
              <div className="pipeline-text">
                <span className="pipeline-name">{step.label}</span>
                <span className="pipeline-sub">{step.sub}</span>
              </div>
              {i < PIPELINE_STEPS.length - 1 && (
                <div className={`pipeline-arrow ${activeStep > i ? 'passed' : ''}`}>→</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Key insight cards */}
      <div className="insight-cards">
        <div className="insight-card glass-panel">
          <div className="insight-icon" style={{ background: 'rgba(245,158,11,0.15)', color: '#f59e0b' }}>
            <Layers size={20} />
          </div>
          <div>
            <div className="insight-title">Multi-Scale Features</div>
            <div className="insight-body">Layers 4, 8 &amp; 12 fused — texture + semantics simultaneously</div>
          </div>
        </div>
        <div className="insight-card glass-panel">
          <div className="insight-icon" style={{ background: 'rgba(16,185,129,0.15)', color: '#10b981' }}>
            <Zap size={20} />
          </div>
          <div>
            <div className="insight-title">Class-Weighted Dice Loss</div>
            <div className="insight-body">Inverse-frequency weights prevent rare class suppression</div>
          </div>
        </div>
        <div className="insight-card glass-panel">
          <div className="insight-icon" style={{ background: 'rgba(56,189,248,0.15)', color: '#38bdf8' }}>
            <Cpu size={20} />
          </div>
          <div>
            <div className="insight-title">Test-Time Augmentation</div>
            <div className="insight-body">Multi-view averaging at inference — zero extra training cost</div>
          </div>
        </div>
      </div>
    </div>
  );
}

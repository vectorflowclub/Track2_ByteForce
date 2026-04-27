import { useState } from 'react';
import { Layers, Activity, AlertTriangle, Zap, BarChart2 } from 'lucide-react';
import { CLASSES, METRICS_DATA, SAMPLE_IMAGES as IMAGES } from './mockData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import './App.css';

function App() {
  const [activeClass, setActiveClass] = useState(null);
  const [selectedImage, setSelectedImage] = useState(IMAGES[0]);
  const [showHeatmap, setShowHeatmap] = useState(false);

  return (
    <div className="dashboard-container">
      {/* Hero Section */}
      <header className="hero-section glass-panel animate-float" style={{ margin: '24px 24px 0', borderBottom: '2px solid var(--accent-cyan)' }}>
        <div className="flex-between">
          <div>
            <h1 className="text-gradient-cyan" style={{ fontSize: '3rem', marginBottom: '8px' }}>Offroad AI Vision</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>DINOv2 Multi-Scale Feature Fusion • 11 Class Segmentation</p>
          </div>
          <div className="benchmark-card glass-panel flex-center" style={{ gap: '16px', border: '1px solid var(--accent-amber)' }}>
            <div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Baseline mIoU</div>
              <div style={{ fontSize: '1.5rem', color: '#ff4b4b' }}>0.20</div>
            </div>
            <Activity className="pulse-amber" color="var(--accent-amber)" />
            <div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Ours mIoU</div>
              <div className="text-gradient-amber" style={{ fontSize: '2rem', fontWeight: 'bold' }}>0.64</div>
            </div>
            <div style={{ paddingLeft: '16px', borderLeft: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Inference Time</div>
              <div style={{ fontSize: '1.5rem', color: 'var(--accent-cyan)' }}>0.4s</div>
            </div>
          </div>
        </div>
      </header>

      <div className="dashboard-grid">
        {/* Sidebar */}
        <aside className="sidebar" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Interactive Legend */}
          <div className="glass-panel">
            <h3 className="flex-center" style={{ gap: '8px', marginBottom: '16px', justifyContent: 'flex-start' }}>
              <Layers size={20} color="var(--accent-cyan)" />
              Class Legend
            </h3>
            <div className="legend-grid" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {CLASSES.map((cls) => (
                <div 
                  key={cls.id}
                  className="legend-item"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    background: activeClass === cls.id ? 'rgba(255,255,255,0.1)' : 'transparent',
                    border: `1px solid ${activeClass === cls.id ? cls.color : 'transparent'}`,
                    cursor: 'pointer',
                    transition: 'var(--transition)',
                    opacity: activeClass !== null && activeClass !== cls.id ? 0.3 : 1
                  }}
                  onClick={() => setActiveClass(activeClass === cls.id ? null : cls.id)}
                >
                  <div className="flex-center" style={{ gap: '12px' }}>
                    <div style={{ width: '16px', height: '16px', borderRadius: '4px', backgroundColor: cls.color }}></div>
                    <span style={{ fontWeight: '500' }}>{cls.name}</span>
                  </div>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{cls.frequency}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Metrics */}
          <div className="glass-panel" style={{ flexGrow: 1 }}>
            <h3 className="flex-center" style={{ gap: '8px', marginBottom: '24px', justifyContent: 'flex-start' }}>
              <BarChart2 size={20} color="var(--accent-amber)" />
              Per-Class IoU
            </h3>
            <div style={{ height: '300px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={METRICS_DATA} layout="vertical" margin={{ top: 0, right: 0, left: 20, bottom: 0 }}>
                  <XAxis type="number" domain={[0, 1]} hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                  <Tooltip 
                    cursor={{fill: 'rgba(255,255,255,0.05)'}} 
                    contentStyle={{ backgroundColor: 'var(--bg-base)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                  />
                  <Bar dataKey="iou" radius={[0, 4, 4, 0]}>
                    {METRICS_DATA.map((entry, index) => {
                      const cls = CLASSES.find(c => c.name === entry.name);
                      return <Cell key={`cell-${index}`} fill={cls ? cls.color : 'var(--accent-cyan)'} opacity={activeClass && CLASSES.find(c => c.id === activeClass)?.name !== entry.name ? 0.3 : 1} />;
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="main-content" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Output Explorer */}
          <div className="glass-panel" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-color)' }} className="flex-between">
              <h3 className="flex-center" style={{ gap: '8px' }}>
                <Zap size={20} color="var(--accent-cyan)" />
                Interactive Prediction Explorer
              </h3>
              <div className="flex-center" style={{ gap: '16px' }}>
                <button 
                  onClick={() => setShowHeatmap(!showHeatmap)}
                  style={{
                    background: showHeatmap ? 'var(--accent-amber)' : 'rgba(255,255,255,0.05)',
                    color: showHeatmap ? '#000' : 'var(--text-primary)',
                    border: '1px solid var(--border-color)',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    transition: 'var(--transition)'
                  }}
                >
                  {showHeatmap ? 'Hide Heatmap' : 'Show Confidence Heatmap'}
                </button>
              </div>
            </div>
            
            {/* Main Visualizer Area */}
            <div style={{ position: 'relative', height: '500px', backgroundColor: '#111' }}>
              <div className="flex-center" style={{ height: '100%', color: 'var(--text-secondary)', flexDirection: 'column', gap: '16px' }}>
                <div style={{ fontSize: '1.2rem' }}>[ Placeholder for Image Slider Comparison ]</div>
                <p>Showing: {selectedImage.name}</p>
                {showHeatmap && <p className="text-gradient-amber">Confidence Heatmap Overlay Active</p>}
                {activeClass !== null && <p style={{ color: CLASSES.find(c => c.id === activeClass).color }}>Isolating: {CLASSES.find(c => c.id === activeClass).name}</p>}
              </div>
            </div>

            {/* Thumbnail Selector */}
            <div style={{ padding: '16px 24px', display: 'flex', gap: '12px', overflowX: 'auto', background: 'rgba(0,0,0,0.3)' }}>
              {IMAGES.map(img => (
                <div 
                  key={img.id}
                  onClick={() => setSelectedImage(img)}
                  style={{
                    minWidth: '120px',
                    height: '80px',
                    borderRadius: '8px',
                    border: `2px solid ${selectedImage.id === img.id ? 'var(--accent-cyan)' : 'transparent'}`,
                    background: '#222',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-secondary)',
                    fontSize: '0.8rem',
                    textAlign: 'center',
                    padding: '8px',
                    transition: 'var(--transition)'
                  }}
                >
                  {img.name}
                </div>
              ))}
            </div>
          </div>

          {/* The Fix / Failure Analysis */}
          <div className="glass-panel">
            <h3 className="flex-center" style={{ gap: '8px', marginBottom: '20px', justifyContent: 'flex-start', color: 'var(--accent-rose)' }}>
              <AlertTriangle size={20} />
              The Fix: Dry Grass vs. Landscape
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: '1.6' }}>
              The single hardest challenge in this dataset is the visual ambiguity between <strong style={{ color: '#f59e0b' }}>Dry Grass</strong> and <strong style={{ color: '#e5e5e5' }}>Landscape</strong>. 
              Our multi-scale feature fusion explicitly solves this by fusing Layer 4 (high-frequency texture) with Layer 12 (semantics).
            </p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
              <div style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '8px', padding: '16px', border: '1px solid var(--border-color)' }}>
                <h4 style={{ marginBottom: '12px', color: 'var(--text-secondary)' }}>Input Crop</h4>
                <div style={{ height: '150px', background: '#222', borderRadius: '4px', marginBottom: '12px' }} className="flex-center text-secondary">Input</div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Visually identical bare ground and sparse dry grass.</p>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '8px', padding: '16px', border: '1px solid var(--accent-rose)' }}>
                <h4 style={{ marginBottom: '12px', color: 'var(--text-secondary)' }}>Baseline Model</h4>
                <div style={{ height: '150px', background: '#222', borderRadius: '4px', marginBottom: '12px' }} className="flex-center text-secondary">Baseline</div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Fails to detect texture. Classifies everything as Landscape.</p>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '8px', padding: '16px', border: '1px solid var(--accent-green)' }}>
                <h4 style={{ marginBottom: '12px', color: 'var(--text-secondary)' }}>Our Multi-Scale Fix</h4>
                <div style={{ height: '150px', background: '#222', borderRadius: '4px', marginBottom: '12px' }} className="flex-center text-secondary">Ours</div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Layer 4 texture fusion successfully isolates the high-frequency grass.</p>
              </div>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}

export default App;

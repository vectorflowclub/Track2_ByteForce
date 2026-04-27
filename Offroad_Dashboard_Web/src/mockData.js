export const CLASSES = [
  { id: 0,  name: 'Background',    color: '#1a1a1a', frequency: 0.05 },
  { id: 1,  name: 'Trees',         color: '#10b981', frequency: 5.2  },
  { id: 2,  name: 'Lush Bushes',   color: '#34d399', frequency: 3.8  },
  { id: 3,  name: 'Dry Grass',     color: '#f59e0b', frequency: 14.1 },
  { id: 4,  name: 'Dry Bushes',    color: '#d97706', frequency: 6.5  },
  { id: 5,  name: 'Ground Clutter',color: '#78716c', frequency: 2.1  },
  { id: 6,  name: 'Flowers',       color: '#ec4899', frequency: 1.2  },
  { id: 7,  name: 'Logs',          color: '#92400e', frequency: 0.8  },
  { id: 8,  name: 'Rocks',         color: '#a8a29e', frequency: 4.5  },
  { id: 9,  name: 'Landscape',     color: '#d4c5a9', frequency: 31.0 },
  { id: 10, name: 'Sky',           color: '#38bdf8', frequency: 30.75},
];

export const METRICS_DATA = [
  { name: 'Trees',          iou: 0.65, baseline: 0.30 },
  { name: 'Lush Bushes',    iou: 0.58, baseline: 0.25 },
  { name: 'Dry Grass',      iou: 0.42, baseline: 0.18 },
  { name: 'Dry Bushes',     iou: 0.45, baseline: 0.20 },
  { name: 'Ground Clutter', iou: 0.35, baseline: 0.12 },
  { name: 'Flowers',        iou: 0.29, baseline: 0.05 },
  { name: 'Logs',           iou: 0.28, baseline: 0.04 },
  { name: 'Rocks',          iou: 0.55, baseline: 0.22 },
  { name: 'Landscape',      iou: 0.72, baseline: 0.45 },
  { name: 'Sky',            iou: 0.91, baseline: 0.70 },
];

// Confusion matrix — rows = ground truth, cols = predicted (11 classes, index 0 = Background)
export const CONFUSION_MATRIX = [
  [0.95, 0.00, 0.00, 0.01, 0.00, 0.01, 0.00, 0.00, 0.01, 0.01, 0.01],
  [0.00, 0.65, 0.12, 0.05, 0.06, 0.02, 0.01, 0.01, 0.03, 0.03, 0.02],
  [0.00, 0.08, 0.58, 0.10, 0.12, 0.03, 0.02, 0.01, 0.02, 0.02, 0.02],
  [0.00, 0.02, 0.04, 0.42, 0.08, 0.05, 0.01, 0.01, 0.02, 0.28, 0.07],
  [0.00, 0.03, 0.06, 0.12, 0.45, 0.06, 0.02, 0.02, 0.04, 0.15, 0.05],
  [0.00, 0.02, 0.03, 0.08, 0.07, 0.35, 0.02, 0.03, 0.12, 0.20, 0.08],
  [0.00, 0.01, 0.02, 0.05, 0.04, 0.03, 0.29, 0.02, 0.04, 0.30, 0.20],
  [0.00, 0.01, 0.01, 0.04, 0.05, 0.04, 0.02, 0.28, 0.18, 0.25, 0.12],
  [0.00, 0.02, 0.02, 0.04, 0.05, 0.08, 0.01, 0.03, 0.55, 0.14, 0.06],
  [0.00, 0.01, 0.01, 0.18, 0.06, 0.04, 0.02, 0.01, 0.05, 0.72, 0.10],
  [0.00, 0.01, 0.01, 0.02, 0.01, 0.01, 0.01, 0.00, 0.01, 0.01, 0.91],
];

export const SAMPLE_IMAGES = [
  {
    id: 1,
    name: 'High Ambiguity — Dry Terrain',
    difficulty: 0.82,
    description: 'Sparse dry grass blending into bare landscape',
    distribution: [
      { name: 'Landscape', value: 38, color: '#d4c5a9' },
      { name: 'Dry Grass',  value: 32, color: '#f59e0b' },
      { name: 'Sky',        value: 18, color: '#38bdf8' },
      { name: 'Dry Bushes', value: 8,  color: '#d97706' },
      { name: 'Rocks',      value: 4,  color: '#a8a29e' },
    ],
    failureRegion: 'Bottom-left quadrant — model predicted Landscape where Dry Grass is sparse and low-frequency texture mimics bare ground.',
    resolution: '1280 × 720',
    inferenceMs: 312,
  },
  {
    id: 2,
    name: 'Rare Classes — Flowers & Logs',
    difficulty: 0.74,
    description: 'Scene containing rare class instances',
    distribution: [
      { name: 'Sky',        value: 28, color: '#38bdf8' },
      { name: 'Landscape',  value: 25, color: '#d4c5a9' },
      { name: 'Trees',      value: 18, color: '#10b981' },
      { name: 'Flowers',    value: 12, color: '#ec4899' },
      { name: 'Logs',       value: 10, color: '#92400e' },
      { name: 'Dry Grass',  value: 7,  color: '#f59e0b' },
    ],
    failureRegion: 'Center — Flowers misclassified as Ground Clutter due to low pixel frequency in training data.',
    resolution: '1280 × 720',
    inferenceMs: 298,
  },
  {
    id: 3,
    name: 'Dense Texture — Vegetation',
    difficulty: 0.65,
    description: 'Heavy vegetation with overlapping classes',
    distribution: [
      { name: 'Trees',       value: 35, color: '#10b981' },
      { name: 'Lush Bushes', value: 28, color: '#34d399' },
      { name: 'Sky',         value: 20, color: '#38bdf8' },
      { name: 'Dry Grass',   value: 10, color: '#f59e0b' },
      { name: 'Rocks',       value: 7,  color: '#a8a29e' },
    ],
    failureRegion: 'Upper-right — Lush Bushes confused with Trees at canopy boundary where color histograms overlap.',
    resolution: '1280 × 720',
    inferenceMs: 325,
  },
  {
    id: 4,
    name: 'Standard — Open Desert',
    difficulty: 0.31,
    description: 'Clear open terrain, model performs well',
    distribution: [
      { name: 'Sky',        value: 45, color: '#38bdf8' },
      { name: 'Landscape',  value: 40, color: '#d4c5a9' },
      { name: 'Rocks',      value: 10, color: '#a8a29e' },
      { name: 'Dry Grass',  value: 5,  color: '#f59e0b' },
    ],
    failureRegion: 'None significant — high confidence across all regions.',
    resolution: '1280 × 720',
    inferenceMs: 287,
  },
];

export const BENCHMARK_DATA = [
  { model: 'Baseline (starter)',   miou: 0.20, inferenceMs: 820, epochs: 0  },
  { model: 'Ours — 10 epochs',     miou: 0.45, inferenceMs: 412, epochs: 10 },
  { model: 'Ours — 30 epochs',     miou: 0.64, inferenceMs: 398, epochs: 30 },
];

export const TRAINING_CURVE = Array.from({ length: 30 }, (_, i) => ({
  epoch: i + 1,
  ce:   parseFloat((1.8 * Math.exp(-0.12 * i) + 0.25 + (Math.random() * 0.04 - 0.02)).toFixed(3)),
  dice: parseFloat((1.2 * Math.exp(-0.10 * i) + 0.18 + (Math.random() * 0.04 - 0.02)).toFixed(3)),
  miou: parseFloat((0.64 * (1 - Math.exp(-0.15 * i)) + (Math.random() * 0.02 - 0.01)).toFixed(3)),
}));

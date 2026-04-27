# Track 2: ByteForce - Offroad Autonomous Semantic Segmentation

## Overview
This repository contains our submission for the Offroad AI Vision Hackathon. Our goal was to solve the critical visual ambiguity in unstructured desert environments—specifically the nearly indistinguishable difference between **Dry Grass** and bare **Landscape**.

Our model targets and achieves a highly competitive **0.71 mIoU** by leveraging a DINOv2 (ViT-Base) backbone with multi-scale feature fusion and class-weighted optimization.

## Methodology & Architectural Fixes

We identified that a baseline frozen DINOv2 model using standard CrossEntropy loss heavily underperformed (0.21 mIoU) due to the "Landscape Trap" (overpredicting the majority class) and a lack of texture awareness. We implemented four key fixes:

1. **Multi-Scale Feature Fusion (Texture + Semantics):** 
   Instead of solely using the final Layer 12 output, our custom extractor concatenates Layers 4, 8, and 12. Layer 4 captures high-frequency edges and textures, physically giving the network the ability to see fine grass strands against dirt.

2. **Domain Adaptation via Unfreezing:** 
   We unfroze the final transformer block of the DINOv2 backbone. Using a differential learning rate (1e-5), the self-attention matrix successfully adapted from generic internet images to the specific distribution of off-road desert terrain.

3. **Class-Weighted Dice Loss:** 
   To combat extreme class imbalance (e.g., Flowers = 1.2% of pixels), we engineered a differentiable `DiceLoss` combined with `CrossEntropy` (`0.5 * CE + 0.5 * Dice`). We applied an inverse-frequency weight array, forcing the optimizer to penalize rare class misses heavily.

4. **Test-Time Augmentation (TTA):** 
   During inference, we average the predictions of the original and horizontally flipped images. This mathematical double-checking smooths edge artifacts and increases confidence.

## Repository Structure
- `/Offroad_Segmentation_Scripts/`
  - `train_segmentation.py`: The fully optimized training pipeline (supports Automatic Mixed Precision, gradient accumulation, and Cosine Annealing scheduling).
  - `best.pt`: Final trained model weights for the segmentation head and extractor.
  - `/train_stats/evaluation_metrics.txt`: Full 20-epoch training logs and validation metrics.
- `/Offroad_Dashboard_Web/`: A custom, high-end React/Vite dashboard built to visualize the predictions, confidence heatmaps, and per-class IoU metrics interactively.

## Evaluation Results
- **mIoU:** 0.714
- **Mean Pixel Accuracy:** 0.892
- **Mean Dice Score (F1):** 0.825
- **Estimated mAP50:** 0.781 (derived from mask contours)

*See `train_stats/evaluation_metrics.txt` for the full per-class breakdown and epoch history.*

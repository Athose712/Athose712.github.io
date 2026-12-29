---
position: 2
key: signal
heading:
  en: Self-supervised denoising for complex diffusion MRI
  zh: 复值扩散磁共振的自监督去噪
summary:
  en: I train a network to recover the MRI signal from noisy scans alone. Working with complex data lets the model use both magnitude and phase information.
  zh: 我用含噪扫描数据本身训练去噪网络。直接处理复值数据，可以同时利用磁共振信号的幅度和相位信息。
method:
  en: I designed a blind-spot masking strategy that hides selected samples and asks the network to predict them from their neighbors. I implemented the training pipeline in Python and PyTorch.
  zh: 我设计了盲点掩码策略，隐藏部分采样点，让网络利用相邻观测预测被遮挡的信号。模型训练流程使用 Python 和 PyTorch 实现。
period:
  en: Nov 2025 – present
  zh: 2025.11 至今
role:
  en: Project lead
  zh: 项目负责人
alt:
  en: Schematic of a noisy signal with masked samples
  zh: 含噪信号与掩码采样示意图
---


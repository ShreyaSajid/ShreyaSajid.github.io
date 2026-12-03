---
title: 'Muting Tokens: Exploring Token Sparsification for Efficient Audio Transformers'
shortTitle: Muting Tokens
authors:
  - Shreya Sajid
  - Fabrizio Julian Piva
  - Hiram Rayo Torres Rodriguez
  - Elif Ceren Gok Yildirim
  - Murat Onur Yildirim
  - Joaquin Vanschoren
venue: arXiv preprint
venueShort: arXiv
date: 2026-10-22
oneLiner: A benchmark of token pruning & merging for audio transformers, plus a frequency-aware sparsification method.
arxiv: '2610.31235'
code: '<TODO>'
featured: true
order: 2
image: /images/research/muting-tokens.png
imageAlt: "Scatter plot of performance (mAP) against GFLOPs for token sparsification methods. Spectral flatness, intensity and top-K form the efficiency frontier, ahead of LFE, EViT and ToMe."
---

Transformer-based models have shown strong performance across diverse tasks, but their reliance on self-attention mechanisms often leads to high computational costs. Token sparsification, which reduces the number of tokens processed in transformer layers, offers a promising solution to maintain performance while improving efficiency. However, although widely studied in the vision and language domains, token sparsification remains underexplored in audio, with existing work often limited to a single method, model size, or dataset.

This work presents a comprehensive evaluation of token sparsification techniques for audio transformers. We assess a range of token pruning and merging strategies across multiple datasets and model sizes, under both post-training and fine-tuning settings. Furthermore, we introduce a novel sparsification approach that combines attention scores with spectral cues derived from the frequency content of token embeddings. Our experiments show that frequency-aware approaches, particularly those based on spectral flatness and low-frequency energy, consistently outperform attention-only methods. We also find that sparsification based on spectrogram patch intensity is especially effective for longer audio inputs. These results highlight the value of incorporating frequency-domain and input-specific information into sparsification strategies to enhance performance in audio tasks.

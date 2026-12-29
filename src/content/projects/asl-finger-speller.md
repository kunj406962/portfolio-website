---
title: ASL Finger-Speller
summary: PyTorch, MediaPipe, OpenCV, computer vision
category: Machine Learning
order: 3
featured: true
images: []
github: 
---
**Problem:** Recognize static ASL fingerspelling letters live from a webcam and turn it into a game.

**My part:** Solo. I extracted hand keypoints with MediaPipe, trained a small neural network in PyTorch and built the game logic.

**Result:** 93% validation accuracy over 28 classes and 92.6% system accuracy on a fresh webcam session. It works mainly with one hand, and some letters are weak.

---
title: Neuro Cars
summary: C++20, neuroevolution, multithreading, SFML
category: Systems
order: 1
featured: true
images: [neuro-cars.png, neuro-benchmarks.png,neuro-cars.gif]
github: 
---
**Problem:** Teach cars to drive randomly generated tracks without any ML framework.

**My part:** Solo. I wrote the neural network, genetic algorithm, track generator and thread pool from scratch in C++20, with SFML for graphics.

**Result:** The thread pool cut a 1,600-run benchmark from 491.2 ms to 62.9 ms on 16 threads (7.81x), with results identical to single-threaded runs.

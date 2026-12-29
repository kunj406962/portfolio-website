---
title: Job Agent
summary: Python, web scraping, Gemini API, GitHub Actions
category: Automation
order: 5
featured: false
images: [job-agent.png, job-agent-2.png]
github: 
---
**Problem:** Searching several job boards for internships by hand is slow and repetitive.

**My part:** Solo. I built a Python pipeline that pulls from job APIs, job boards and about 50 employer careers pages, then filters with keywords and Gemini.

**Result:** Runs every 12 hours on GitHub Actions, removes duplicates and sends an Excel tracker to Discord.

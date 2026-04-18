# FitTracker Pro 🏋️

A full-featured personal fitness tracking app built with React + Vite, deployable to Netlify.

## Features
- ✅ Daily workout tracking with completion %
- ✅ Meal logging with custom meals + macros
- ✅ Water & sleep tracking
- ✅ Weight logging with history
- ✅ BMI calculator (auto from height + weight)
- ✅ Editable calorie & macro goals
- ✅ Edit profile / reset anytime
- ✅ Export data as CSV or JSON backup
- ✅ Weekly workout completion chart
- ✅ 30-day habit heatmap
- ✅ Progress photos
- ✅ Body measurements tracker
- ✅ Browser notification reminders
- ✅ AI Coach powered by Claude

## Setup

```bash
npm install
npm run dev
```

## Deploy to Netlify

1. Push this folder to a GitHub repo
2. Go to netlify.com → Add new site → Import from Git
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click Deploy

## AI Coach Setup

The AI Coach feature calls the Anthropic API. On Netlify, you'll need to set up a proxy or use the Anthropic API key via environment variable. The easiest way:

1. Create a Netlify function to proxy requests
2. Or use the Claude.ai artifact version which handles auth automatically

## Data Storage
All data is stored in `localStorage` — completely private, no server needed.

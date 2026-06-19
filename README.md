# Prepwise

Personalized DSA prep platform for placement season. Enter your Leetcode/Codeforces handle, pick a target company, and get a topic-wise weakness analysis + company-specific problem recommendations.

## Tech Stack

- React + Vite (frontend)
- CSS Modules (styling)
- No backend needed — fully client-side

## Getting Started

```bash
npm install
npm run dev
```

## Deploy (Free)

**Vercel:** Push to GitHub → vercel.com → Import project → done.

**Netlify:** Push to GitHub → netlify.com → New site → build command: `npm run build`, publish dir: `dist`

## Project Structure

```
src/
  components/
    InputForm.jsx        # Handle input + company selector
    Results.jsx          # Stats, topic bars, problem list
  utils/
    analyzeProfile.js    # Core logic — topic scoring + problem mapping
  App.jsx
```

## How It Works

1. User enters Leetcode/CF handle and selects target company
2. analyzeProfile() generates topic scores based on company weightage
3. Weak topics mapped to real Leetcode problems for that company
4. Results shown as topic strength bars + direct problem links

## Future Improvements

- Real Leetcode GraphQL API integration for actual submission data
- Real Codeforces API for rating + problem history
- Problem completion tracking
- Multi-company comparison

# PathForge: AI-Powered Career Development Platform
Hackathon: UnsaidTalks AI-Powered Career Development Platform.
PathForge takes a student from "I'm not sure what to do" to a personalised, trackable plan.

**Demo video:** <PASTE GOOGLE DRIVE LINK HERE>

## Features
- **Onboarding**: education, experience, interests, known skills, weekly hours and target weeks.
- **Career exploration**: 5 tech roles ranked by interest and skill match, with reasons.
- **Skill assessment and gap analysis**: 4-level self-rating per role skill, ranked gaps with hours to close.
- **Adaptive roadmap**: week-by-week plan fitted to your hours and timeline, with a feasibility check. Finishing a topic upgrades your skill level; "Re-plan" rebuilds the roadmap from current skills.
- **Projects**: beginner/intermediate/advanced projects matched to your readiness, plus AI-generated custom ideas.
- **Progress dashboard**: readiness ring, tasks, hours, skill bars, activity log.
- **Prepare**: interview checklist and an AI mock interviewer.
- **AI mentor**: chat that knows your profile, skills and progress.

## AI usage
Anthropic Claude (Messages API, default `claude-sonnet-4-6`) via a server-side proxy (`/api/ai`). It powers: career advice, gap analysis, task-level roadmap personalisation (structured JSON), custom projects, progress reviews, mentor chat and mock interviews. Without a key, deterministic local logic still powers matching, gaps, roadmap and tracking, and AI buttons show a graceful fallback.

## Run
```bash
export ANTHROPIC_API_KEY=sk-ant-...   # optional but recommended (Windows: set ANTHROPIC_API_KEY=...)
node server.js                         # Node 18+, no dependencies
# open http://localhost:3000
```
Data is stored in the browser (localStorage). Tech: vanilla JS/HTML/CSS, Node http server, Claude API.

## Structure
`index.html` app (UI + logic + role data) · `server.js` static server + AI proxy · `PROGRESS.md` dev log

## Deploy on Vercel
Import the repo at vercel.com/new (Framework: Other, no build command). Add env var `ANTHROPIC_API_KEY` (optional `ANTHROPIC_MODEL`), then deploy. `api/*.js` are the serverless versions of `server.js`.

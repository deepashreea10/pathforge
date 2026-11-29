# PathForge: AI-Powered Career Development Platform

> Built for the UnsaidTalks **AI-Powered Career Development Platform** hackathon.

| | |
|---|---|
| **Live demo** | https://pathforge-drl7.vercel.app/ |
| **Demo video (Google Drive, "Anyone with the link")** | <PASTE GOOGLE DRIVE LINK HERE> |

## 1. Project Overview & Problem Solved
Many students don't know which tech career to pursue, which skills they lack, or whether they are making real progress. They rely on generic roadmaps and scattered resources.

**PathForge** is an AI career companion that takes a student from career confusion to a structured, personalised journey: it learns the student's background and goals, finds suitable career paths, measures skill gaps, builds a time-boxed roadmap that adapts as they learn, suggests portfolio projects, tracks progress and prepares them for interviews.

## 2. Key Features
- **Onboarding profile**: education, experience level, interests, existing skills, weekly hours and target weeks.
- **Career exploration**: five tech roles (AI/ML Engineer, Data Scientist, Full Stack Developer, Cloud/DevOps Engineer, Cybersecurity Analyst) ranked by a match % with the reasons shown.
- **Skill assessment and gap analysis**: 4-level self-rating per role skill, ranked gaps with hours needed, and an AI gap analysis.
- **Personalised, adaptive roadmap**: a week-by-week plan fitted to available hours and timeline, with a feasibility warning. Completing a topic upgrades the skill and raises job readiness; "Re-plan" rebuilds the roadmap from current skills. AI can rewrite every task for the student's level and role.
- **Project recommendations**: beginner/intermediate/advanced projects matched to readiness, plus AI-generated custom ideas.
- **Progress dashboard**: readiness ring, task and hour counts, skill bars and an activity log.
- **Interview preparation**: role-specific checklist and an AI mock interviewer.
- **AI mentor chat**: knows the student's profile, skill levels and progress.
- **Works without a key**: matching, gaps, roadmap and tracking are deterministic, so the core product never breaks; AI buttons degrade gracefully.

## 3. Tech Stack
- **Frontend:** vanilla HTML, CSS and JavaScript in a single file (`index.html`), inline SVG icons, no build step and no dependencies. Data is saved in the browser (localStorage).
- **Backend:** Node.js (18+) serverless functions (`api/`) for Vercel, plus a zero-dependency local server (`server.js`). The API key stays server-side.
- **AI:** Google Gemini API (free tier) or Anthropic Claude API.
- **Deployment:** Vercel.

## 4. How to Run
**Locally (Node 18+):**
```bash
git clone <your-repo-url> && cd <repo>
export GEMINI_API_KEY=your_key      # free key: aistudio.google.com  (or ANTHROPIC_API_KEY)
# Windows (cmd): set GEMINI_API_KEY=your_key
node server.js
# open http://localhost:3000
```
No `npm install` is needed. Without a key the app still runs in offline mode.

**Deploy on Vercel:** import the repo at vercel.com/new (Framework: *Other*, no build command), add the environment variable `GEMINI_API_KEY` (or `ANTHROPIC_API_KEY`; optional `GEMINI_MODEL`), then deploy and redeploy after changing variables.

## 5. AI Tools Used & Their Contribution
| Tool | Where it is used | Contribution |
|---|---|---|
| **Google Gemini API** (`gemini-flash-latest`) or **Anthropic Claude API** (`claude-sonnet-4-6`), chosen via the key that is set | `api/_llm.js` via `/api/ai` | Career advice, AI skill-gap analysis, structured-JSON task personalisation for the roadmap, custom project ideas, progress reviews, mentor chat and mock interviews. Every prompt includes the student's profile, skill levels, readiness and progress, so answers are personal rather than generic. |
| **Claude (Anthropic)** as a development assistant | Build time only | Helped design the architecture and write and test the code. |

Roles, skills, hours and projects are curated in the app (`R` in `index.html`); the roadmap scheduler is deterministic logic, with AI layered on top for personalisation and guidance.

## 6. Project Structure
```
index.html        UI, logic and role data
api/_llm.js       provider-agnostic AI call (Gemini or Claude)
api/ai.js         Vercel function: POST /api/ai
api/status.js     Vercel function: GET /api/status
server.js         local server with the same endpoints
vercel.json       function config
PROGRESS.md       development log
```

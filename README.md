# PathForge: AI-Powered Career Development Platform

> Built for the UnsaidTalks **AI-Powered Career Development Platform** hackathon.

| Resource | Link |
|---|---|
| **Live demo** | https://pathforge-drl7.vercel.app/ |
| **Demo video** | https://drive.google.com/file/d/1LKTdYdW3HKWJXMC1KbVXaSiNzPxAyS9x/view?usp=sharing |

## 1. Project Overview & Problem Solved

### The problem
The tech industry changes fast, and students and fresh graduates struggle to answer three basic questions:
- **Which career path suits me?** There are many roles, and most advice is generic.
- **What skills am I missing?** Students rarely know how their current skills compare with what a role needs.
- **What should I do next, and am I improving?** They rely on scattered tutorials and one-size-fits-all roadmaps, so they spend months learning without direction or a way to measure progress.

### Our solution
**PathForge** is an AI career companion that turns this confusion into a clear, personal, trackable plan. It learns the student's education, experience, interests, skills and available time, then guides them step by step:

1. **Discover**: it ranks tech careers by how well they fit the student's interests and skills, and explains why.
2. **Assess**: the student rates their current level in every skill the chosen role needs.
3. **Find gaps**: PathForge shows strengths and the biggest gaps, with the hours needed to close each one.
4. **Plan**: it builds a week-by-week roadmap that fits the student's weekly hours and target timeline, and warns if the goal is unrealistic.
5. **Build**: it recommends portfolio projects matched to the student's level.
6. **Track and adapt**: finishing topics raises skill levels and job-readiness, and the roadmap can be re-planned from the student's current skills.
7. **Prepare**: an interview checklist and an AI mock interviewer get the student ready for opportunities.

### What makes it different
- **Personal, not generic:** every recommendation and every AI prompt uses the student's own profile, skill levels, timeline and progress.
- **Adaptive:** the plan evolves as the student learns, instead of being a static PDF roadmap.
- **Realistic:** the roadmap checks the plan against the hours the student actually has.
- **Reliable:** the core engine (matching, gaps, scheduling, tracking) is deterministic and works without AI. AI adds personalisation, explanation and coaching on top, so the product never breaks if an AI service is unavailable.

### Outcome
A student moves from "I don't know where to start" to knowing the career they are aiming for, where they stand today, what to learn each week, which projects to build, and how close they are to being industry-ready.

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

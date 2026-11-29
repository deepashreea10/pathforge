# PathForge — AI-Powered Career Development Platform

**From career confusion to a personalised, actionable learning journey.**

PathForge is an AI-powered career development platform built for students who want to explore technology careers, understand their skill gaps and follow a structured roadmap towards their professional goals.

**Hackathon:** UnsaidTalks — AI-Powered Career Development Platform

## Live Demo

🚀 **[Explore PathForge](https://pathforge-drl7.vercel.app/)**

## Demo Video

*Coming soon — demonstration video will be added here.*

## Features

- **Student Onboarding:** Build a profile with educational background, experience, interests, existing skills, available weekly hours and target timeline.
- **Career Exploration:** Discover five technology career paths ranked according to interest and skill compatibility, with explanations.
- **Skill Assessment:** Evaluate existing skills using a four-level self-rating system.
- **Skill Gap Analysis:** Identify missing skills for selected career roles and view ranked gaps with estimated learning hours.
- **Adaptive Learning Roadmap:** Generate a week-by-week learning plan based on current skills, available time and target timeline. Completing topics updates skill levels, while the Re-plan feature adapts the roadmap to current progress.
- **Project Recommendations:** Explore beginner, intermediate and advanced projects based on skill readiness, along with custom project ideas.
- **Progress Dashboard:** Monitor readiness, completed tasks, learning hours, skill development and activity history.
- **Interview Preparation:** Access an interview preparation checklist and AI-powered mock interviewer.
- **AI Career Mentor:** Get conversational career guidance informed by the student's profile, skills and progress.

## AI Integration

PathForge integrates **Anthropic Claude** through the Messages API using a server-side proxy.

**Default model:** `claude-sonnet-4-6`

AI-powered capabilities include:

- Personalised career advice
- Skill-gap analysis
- Learning roadmap personalisation
- Custom project recommendations
- Progress reviews
- AI mentor conversations
- Mock interviews

**Offline support:** When an API key is unavailable, deterministic local logic continues to support career matching, skill-gap analysis, roadmap generation and progress tracking. AI-dependent features use fallback responses.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML | Application structure |
| CSS | Styling and responsive interface |
| JavaScript | Application logic and interactivity |
| Node.js | Local server and AI proxy |
| Anthropic Claude API | AI-powered guidance |
| Vercel | Deployment and serverless functions |
| localStorage | Browser-based data persistence |

## Project Structure

```text
PathForge/
├── index.html
├── server.js
├── package.json
├── vercel.json
├── api/
│   ├── ai.js
│   └── status.js
├── PROGRESS.md
└── README.md
```

## Run Locally

**Prerequisite:** Node.js 18 or later.

Clone the repository:

```bash
git clone https://github.com/deepashreea10/pathforge.git
cd pathforge
```

Start the application:

```bash
node server.js
```

Open the application at:

```text
http://localhost:3000
```

### Enable Live AI (Optional)

Configure the `ANTHROPIC_API_KEY` environment variable to enable live Claude API functionality.

Never commit API keys or other secrets to the repository.

Without an API key, the application can still run using its offline fallback functionality.

## Deployment

PathForge is deployed using Vercel.

**Live application:** https://pathforge-drl7.vercel.app/

To deploy your own instance:

1. Import the GitHub repository into Vercel.
2. Select **Other** as the framework preset.
3. Leave the build command and output directory empty.
4. Configure `ANTHROPIC_API_KEY` if live AI functionality is required.
5. Deploy the project.

The `api/` directory contains the Vercel serverless functions used for AI integration.

## Data Storage

Student profile information, skills, roadmaps and progress are stored locally in the browser using `localStorage`.

## Built For

**UnsaidTalks — AI-Powered Career Development Platform Hackathon**

The goal of PathForge is to help students understand where they stand, where they want to go and what they need to do next.

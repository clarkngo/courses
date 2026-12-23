# Clark's Courses

A self-paced course platform built with [Astro](https://astro.build), Tailwind CSS, and MDX — deployed on GitHub Pages at [clarkngo.github.io/courses](https://clarkngo.github.io/courses).

## Courses

| Course | Status |
|---|---|
| Physical AI | ✅ Available |
| Digital Twins | ✅ Available |
| Physical AI with Maritime | ✅ Available |
| Impact of AI for First Responders | ✅ Available |
| Secure Agentic AI | ✅ Available |
| Cyber AI | ✅ Available |
| AI & LLM Skills | 🔒 Coming Soon |
| Web Development | 🔒 Coming Soon |
| Data & Python | 🔒 Coming Soon |
| Soft Skills & Career | 🔒 Coming Soon |
| AWS Certification Guide: From Zero to Certified | ✅ Available |
| Strategic Digital Transformation in Global Business | ✅ Available |
| Programming with TypeScript & JavaScript | ✅ Available |
| Information Systems | ✅ Available |
| IT for Managers | ✅ Available |
| IT/OT Security: The Zero-Trust Defense | ✅ Available |
| Programming for Computing | ✅ Available |
| MEAN Full Stack Development | ✅ Available |
| Introduction to Hydraulic Hose and Fittings | ✅ Available |
| Vibe Coding for Future Aviators | ✅ Available |
| Vibe Coding Workshop: Build & Ship Web Apps with AI | ✅ Available |
| Systems Thinking for Product & Engineering Teams | ✅ Available |
| Spec-Driven Development: Writing for AI Agents | ✅ Available |
| Teaching Above the Line | ✅ Available |
| Rift Analytics: Applied Statistics & Data Science with Wild Rift | ✅ Available |
| How to Reclaim Your Power After Abuse | ✅ Available |
| Smart & Secure Systems: One App from Cloud to RAG | ✅ Available |
| Becoming an AWS Technical Account Manager | ✅ Available |
| MCP for Faculty: Connect AI to Your Course | ✅ Available |
| Your GitHub Profile README: A Portfolio Page Recruiters Can Read | ✅ Available |

## Stack

- **Framework:** Astro with static output
- **Styling:** Tailwind CSS
- **Content:** MDX lessons with custom components (`Quiz`, `Pitfall`, `CodeLab`, `YouTubeEmbed`)
- **Deployment:** GitHub Pages via `gh-pages` branch

## Local Development

```bash
npm install
npm run dev
```

## Adding a Course

1. Add a course file to `src/content/courses/<slug>.md` with frontmatter (`title`, `description`, `icon`, `color`, `status`, `order`, `audience`).
2. Add lesson files to `src/content/lessons/<slug>/` with frontmatter (`title`, `module`, `moduleTitle`, `lesson`, `duration`).
3. Set `status` to control visibility:
   - `coming-soon` (default): a locked card in the catalog; no course page.
   - `unlisted`: a working course for testers who have the link. It stays out of the catalog, search, and the continue-learning index, and its pages carry `noindex`.
   - `available`: listed and open to everyone.

   Lesson pages of any course that isn't `available` are marked `noindex`.

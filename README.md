# FinanceAssist AI

> **AI Integration Capstone Project — Educational Prototype**
>
> FinanceAssist AI is designed for learning purposes only. It is **not a substitute for professional accounting or financial advice.**

## Overview
FinanceAssist AI is an interactive accounting learning platform for students, new finance professionals, and small business owners.

## Features
- **Dashboard** — Progress overview and quick navigation
- **Learn Accounting** — 8 core modules with definitions, examples, and sample journal entries
- **Journal Entry Practice** — 10 realistic scenarios with instant feedback
- **Practice Quiz** — 15 multiple-choice questions with score tracking
- **Transaction Analyzer** — Identify balanced/unbalanced entries and errors
- **Sample CSV** — Downloadable realistic mock transactions
- **Glossary** — Searchable 27-term accounting glossary
- **Progress Tracking** — localStorage-persisted across sessions

## Tech Stack
- Angular 16 | TypeScript | SCSS | Angular Router | FormsModule

## Prerequisites
- Node.js 16.14+ | npm 8+

## Setup
```bash
npm install
npx ng serve
# Open: http://localhost:4200
```

## Architecture
```
src/app/
+-- core/models/        # TypeScript interfaces
+-- core/services/      # AccountingKnowledgeService, JournalPracticeService, ProgressService
+-- core/data/          # All mock data (swap with HTTP calls later)
+-- shared/components/  # Navbar, Footer
+-- features/           # Dashboard, Learn, Practice, Quiz, Analyzer, Glossary, Progress
```

## Future Roadmap
- REST API backend with user authentication
- Real AI integration (OpenAI / Azure OpenAI) for adaptive tutoring
- Expanded quiz bank and adaptive learning paths
- Cloud progress sync and PDF export

*Built for the AI Integration Capstone — 2026*

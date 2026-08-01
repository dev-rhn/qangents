# ⚡ QAgent: Autonomous AI QA Testing Agent

> **One-click automated end-to-end test case documentation & executable script generation from any web URL in under 60 seconds.**

[![License: MIT](https://img.shields.io/badge/License-MIT-orange.svg)](LICENSE)
[![Vite](https://img.shields.io/badge/Vite-5.4-purple.svg)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8.svg)](https://tailwindcss.com/)
[![Playwright](https://img.shields.io/badge/Playwright-1.42-green.svg)](https://playwright.dev/)

---

## 📊 Overview

**QAgent** is an AI-powered SaaS developer tool designed to eliminate the manual overhead of writing test cases and boilerplate E2E automation code. By analyzing a web page's structure, accessibility tree, and visual components, QAgent generates both human-readable test documentation and machine-executable test scripts simultaneously powered by a unified **Master JSON Intermediate Representation (IR)**.

```text
[ User Inputs Target URL & Config ]
                 │
                 ▼
 ┌───────────────────────────────┐
 │ STEP 1: Web Crawling & Recon  │ ──► Playwright Headless Browser
 │ - DOM & Accessibility Tree    │     Extracts HTML, ARIA Labels, Interactive Nodes,
 │ - Full-page Visual Snapshot   │     and Network Requests.
 └───────────────┬───────────────┘
                 │
                 ▼
 ┌───────────────────────────────┐
 │ STEP 2: Intent & Context      │ ──► Gemma AI Engine
 │ - Page Type Classification    │     Analyzes DOM + Snapshots to classify intent 
 │ - Interactive Element Mapping │     (e.g., Auth Form, E-Commerce Checkout).
 └───────────────┬───────────────┘
                 │
                 ▼
 ┌───────────────────────────────┐
 │ STEP 3: Master JSON Generation│ ──► Intermediate Representation (IR)
 │ - Positive, Negative, & Edge  │     Produces strict JSON Schema defining 
 │   Test Scenarios              │     steps, selectors, and expected results.
 └───────────────┬───────────────┘
                 │
        ┌────────┴────────┐
        ▼                 ▼
 ┌─────────────┐   ┌─────────────┐
 │  OUTPUT A:  │   │  OUTPUT B:  │
 │ Documentation│  │ Automation  │ ──► Parsers convert Master JSON to Markdown/Jira
 │  Generator  │   │ Script Gen  │     and Executable Playwright/Cypress Code.
 └─────────────┘   └─────────────┘
```

---

## ✨ Core Features

### 🔍 1. Web Crawling & Recon Engine
- **Headless Browser Inspection**: Crawls target URLs, parses DOM hierarchy, maps ARIA accessibility trees, and captures interactive element bounding boxes.
- **Real-time Pipeline Stream**: Live visual execution pipeline with color-coded terminal log feeds (`qagent-recon-stream.log`).

### 🧬 2. Master JSON IR Hub
- **Intermediate Representation (IR)**: Single source of truth defining positive, negative, edge case, and security/accessibility test scenarios.
- **Interactive Scenario Editor**: Filter by test category, search selectors, add custom steps, or export raw JSON schema.

### 📝 3. Output A — Manual QA Documentation
- **Markdown (`.md`)**: Complete formatted test specification document ready for team wikis.
- **CSV (`.csv`)**: Data grid format compatible with Excel and TestRail.
- **Jira JSON**: Jira Software bulk issue import schema.

### 🤖 4. Output B — Automation Script Generator
- **Playwright TypeScript (`.spec.ts`)**: Production-ready Playwright test scripts with strict locators and `expect()` assertions.
- **Cypress JavaScript (`.cy.js`)**: Executable Cypress test specs.
- **Built-in Test Simulation Runner**: Execute test scripts inside a simulated headless browser with step-by-step console logs and timing metrics.

### 👁️ 5. Visual Snapshot & Element Inspector
- Interactive DOM overlay displaying element bounding boxes. Click any element to inspect selectors, ARIA attributes, and linked Master IR scenarios.

---

## 🛠️ Technology Stack

- **Frontend Core**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + Custom CSS Variables
- **Icons**: Lucide React
- **Typography**: Inter (UI) + JetBrains Mono (Code)

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js `v18.0.0` or higher
- npm `v9.0.0` or higher

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/qagent.git
   cd qagent
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## 📂 Project Structure

```text
qagent/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx                   # Header with preset switcher & model selector
│   │   ├── Sidebar.tsx                  # Dashboard left navigation
│   │   ├── FooterBar.tsx                # Fixed dark accent status bar (#18181B)
│   │   ├── UrlInputBar.tsx              # URL input & recon settings drawer
│   │   ├── LiveReconVisualizer.tsx      # Pipeline stepper & terminal log feed
│   │   ├── MasterJsonViewer.tsx         # Intermediate Representation (IR) Hub
│   │   ├── ManualDocViewer.tsx          # Output A (Markdown, CSV, Jira)
│   │   ├── AutomationCodeGenerator.tsx  # Output B (Playwright TS, Cypress JS, Simulator)
│   │   ├── VisualSnapshotMap.tsx        # Interactive DOM bounding box inspector
│   │   ├── DashboardOverview.tsx        # SaaS metrics & quick launcher
│   │   ├── HistoryLibrary.tsx           # Archived scan sessions
│   │   └── ApiIntegrationsModal.tsx     # Jira, GitHub PR, and cURL API key drawer
│   ├── data/
│   │   └── mockData.ts                  # Target presets & sample scan data
│   ├── types/
│   │   └── qagent.ts                    # Master IR & TypeScript definitions
│   ├── utils/
│   │   └── generators.ts                # Master IR, Playwright, Cypress, and Markdown generators
│   ├── App.tsx                          # App state assembly
│   ├── main.tsx                         # Entry point
│   └── index.css                        # Design system & Tailwind directives
├── mvp_plan.md                          # Technical MVP specification
├── ui.md                                # UI/UX design guideline
├── package.json                         # Dependencies & scripts
├── tailwind.config.js                   # Design tokens & color scale
├── vite.config.ts                       # Vite configuration
└── README.md                            # Documentation
```

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

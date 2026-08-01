md_content = """# MVP Technical & Product Plan: **QAgent**
> **Document Status:** Final MVP Specification for Autonomous AI Coding Agent (Antigravity)  
> **Target Audience:** QA Engineers, Software Engineers, DevOps Engineers  
> **Primary Objective:** One-click automated end-to-end test case documentation & executable script generation from a website URL.

---

## 📊 Executive Summary & Core Value Proposition

| Key Metric / Aspect | Detail |
| :--- | :--- |
| **Product Name** | **QAgent** |
| **Primary Goal** | Convert any web URL into comprehensive QA documentation & executable E2E automation scripts in under 60 seconds. |
| **Core Architecture** | **Single Analysis Engine, Dual Output Generator** powered by a unified Master JSON Intermediate Representation (IR). |
| **Target Users** | Manual QA, Automation QA Engineers, DevOps Teams, Full-Stack Developers. |
| **Output Formats** | **Manual QA:** Markdown, CSV, Jira JSON. <br>**Automation QA:** Playwright TypeScript, Cypress JS. |

---

## 1. System Vision & Architecture

**QAgent** is an AI-powered SaaS developer tool designed to eliminate the manual overhead of writing test cases and boilerplate E2E automation code. By analyzing a web page's structure, accessibility tree, and visual components, QAgent generates both human-readable test documentation and machine-executable test scripts simultaneously.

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
 │ STEP 2: Intent & Context Analysis │ ──► Gemma AI Engine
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
# SteadyGround (`v1.1.0`)

A local-first, offline-capable calm relationship & self-regulation companion designed for an autistic husband navigating marriage and parenting three pre-teens (ages 9–13) alongside his Brazilian wife (Bipolar Disorder Type 1 + ADHD) across Painesville, Ohio (`us_home`), Florestal & Betim, Minas Gerais (`brazil_visit`), and Long-Distance seasons.

## Core Design Guardrails
- **$0 / R$0 Disposable Budget:** Every outing, couple micro-date, and care quest relies strictly on free infrastructure and household staples.
- **100% Touch-Free Affection:** Expresses warmth through executive-load removal, ambient care, predictable teamwork, and warm specific speech rather than physical touch.
- **100% Local-First Privacy:** All logs, drafts, reflections, and progress live strictly in browser `localStorage` with zero external analytics, telemetry, or cloud accounts. (The optional update checker queries only `version.json` / GitHub Releases metadata.)

---

## App Functions & Modules

1. **Today (`TodayView`):** Daily 5-minute grounding loop connecting Radar Check-In, Decoder Drill, Care Quest execution, Skill Tree XP, and active Grace Shields.
2. **Dual-Cycle Radar (`RadarView` + `RhythmStrip` + `SafetyPlanCard`):**
   - Combines Menstrual Cycle phase + Bipolar I / ADHD Neuro-Weather + early warning signals (`sleep_reduced`, `racing_speed`, `accusation_spike`, `preteen_screen_clash`, `brazil_us_transition`).
   - Generates tailored daily communication posture, safety alerts, and a 14-day visual rhythm strip, plus a local Mania / Crisis Safety Plan.
3. **41-Scenario Literal-to-Emotional Conflict Decoder & SOS Mode (`DecodeView` + `SosOverlay` + `LiteralDetoxCard`):**
   - 41 bilingual scenarios across 6 thematic packs (*Financial & Work*, *Comparisons*, *Cabin Fever & Outings*, *Autistic Misunderstandings*, *Bipolar Escalations*, *Parenting & Overwhelm*).
   - Interactive multiple-choice drills separating JADE/logic counter-attacks and burnout fawning from calm **LEAP + DBT GIVE/FAST** responses.
   - Instant **SOS Shield** with 6 rapid trigger chips and a 30-second **Literal Detox** checklist.
4. **Green Zone Conversation Planner (`GreenZonePlannerView`):**
   - **Dual-Nervous-System Readiness Gate** wired to live Radar state + his Autistic Battery + a 3-item pre-flight check (battery, kids occupied, 10–15 min hard stop).
   - **Autistic-to-ADHD Scripting Engine (45-Second Rule)** with a live **Bilingual Phrase Linter** (catching extended-family triggers, diagnostic labels, spreadsheet JADE phrasing, and cold/robotic openings).
   - **12 Pre-Built Blueprints**, 4 live **If-She-Pivots** fallback branches, 3-bullet Glance Cards, and local queued drafts + reflections.
5. **78-Item Zero-Cost Activity, Outing & Care Catalog (`CareView`):**
   - Free family outings (*Going Out* quests with 3-kid husband-led silent prep checklists), couple micro-dates, touch-free affection micro-acts, and autistic recharge rituals tailored specifically to **Painesville, OH** (Morley Library, Headlands Beach, Fairport Harbor, Penitentiary Glen, Indian Point, Veterans Park) and **Florestal · Betim, MG** (Campus UFV-Florestal, Praça da Matriz, Parque Ecológico Felisberto Neves, SESC Contagem-Betim), plus Long Distance.
   - Smart **Best for Today's Radar**, Audience, Time Budget, and Autistic Sensory Cost filters.
6. **Autistic Energy, Multi-Source Rumination Reset & Gemini Audio Reflection (`EnergyView` + `DecodeView`):**
   - Tracks Sensory Load, Masking Fatigue, and Rumination Loop, alongside 1-tap reset rituals and multi-select nervous-system sources in the Literal-Rumination Circuit Breaker.
   - Discreet local audio **Voice Note** recording (both inside `Decode → AI Reflection` and disguised on the Safe Screen `FocusFlow` / `Organizador Diário`), stored in IndexedDB and analyzed on demand with your local **Google Gemini API** key (live `/v1beta/models` discovery + `404` self-healing) to save an evaluated custom reflection script straight into your Script Vault.
7. **Split-Brain Bilingual Engine (`EN Coach · Speak PT-BR`, `100% PT-BR`, `100% EN`):**
   - Keep coaching notes and autistic cognitive reframing in English while speaking natural Brazilian Portuguese scripts customized with your chosen vocative (`Amor`, `Vida`, `Bem`, custom name, or neutral).
8. **1-Click Safe Screen / Neutral View (`FocusFlow` / `Organizador Diário`):**
   - Press `Esc` twice, click **Neutral View**, or enable idle auto-hide to mask the workspace behind a calm daily habit tracker (with an innocuous Voice Note pill and free 1-click **Switch Workspace** button).
9. **Settings, Local JSON Backup, PWA Install & Automatic App Updates:**
   - Full JSON Export/Import backup, theme toggle (`Warm Sand` / `Calm Dusk`), optional cycle estimator, Gemini API key tester, **Install Application** PWA button, and built-in **App Updates & Version** controls.

---

## Development & Build

```bash
npm install
npm run typecheck
npm test
npm run build
```

Production builds output to `dist/` with relative asset paths (`base: './'`) and are configured for automated GitHub Pages deployment via `.github/workflows/deploy.yml`.

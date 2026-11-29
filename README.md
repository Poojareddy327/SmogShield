# 🛡️ SmogShield AI — Winter Smog & Clean Air Intelligence System

> **A GenAI-powered environmental health assistant helping families and urban communities navigate severe winter smog, radiation inversions, and hazardous particulate pollution (PM2.5 / PM10) through low-emission routines, DIY indoor air quality engineering, and quantified exposure mitigation.**

[![Live Web Application](https://img.shields.io/badge/Live_Demo-smog--shield--itat.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://smog-shield-itat.vercel.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-teal.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7+-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?logo=vite)](https://vitejs.dev/)
[![Google Gemini API](https://img.shields.io/badge/AI-Google%20Gemini%202.0%20Flash-4285F4?logo=google)](https://aistudio.google.com/)
[![Tailwind CSS v4](https://img.shields.io/badge/TailwindCSS-v4.0-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)

---

## 🌐 Live Production Deployment

| Environment | URL | Status |
| :--- | :--- | :---: |
| **Production Web App** | **[https://smog-shield-itat.vercel.app/](https://smog-shield-itat.vercel.app/)** | 🟢 Live & Operational |
| **GitHub Repository** | **[https://github.com/Poojareddy327/SmogShield](https://github.com/Poojareddy327/SmogShield)** | 🟢 Main Branch |

---

## 📑 Table of Contents
1. [The Crisis: Winter Thermal Inversions & Toxic Smog](#-the-crisis-winter-thermal-inversions--toxic-smog)
2. [Scientific Research & Mathematical Formulations](#-scientific-research--mathematical-formulations)
   - [The Atmospheric Boundary Layer & Thermal Inversion Mechanics](#1-the-atmospheric-boundary-layer--thermal-inversion-mechanics)
   - [Official CPCB Indian NAQI Formulation](#2-official-cpcb-indian-naqi-formulation)
   - [Berkeley Earth Cigarette Equivalence Formulation](#3-berkeley-earth-cigarette-equivalence-formulation)
   - [Aerosol Physics: CADR, ACH & 60-Minute Decay Modeling](#4-aerosol-physics-cadr-ach--60-minute-decay-modeling)
3. [Key Architecture & Core Features](#-key-architecture--core-features)
   - [Low-Emission Daily Routine Planner & 48h Inversion Window](#1-low-emission-daily-routine-planner--48h-forecast)
   - [Commute Smog Corridor Comparison (Home vs. Work/School)](#2-commute-smog-corridor-comparison)
   - [Indoor Air Quality (IAQ) Hacks & DIY Engineering](#3-indoor-air-quality-iaq-hacks--diy-engineering)
   - [Interactive Room CADR & Toddler Safe-Sleeping Simulator](#4-interactive-room-cadr--toddler-safe-sleeping-simulator)
   - [Household Impact Analytics & 1-Click Printable PDF Plan](#5-household-impact-analytics--1-click-printable-pdf-plan)
   - [Community Smog Shield & Clean Air Haven Network](#6-community-smog-shield--clean-air-haven-network)
   - [Dual-Intelligence AI Copilot (Google Gemini 2.0 Flash)](#7-dual-intelligence-ai-copilot)
4. [Technology Stack](#-technology-stack)
5. [Data Sources & Privacy Guarantee](#-data-sources--privacy-guarantee)
6. [Getting Started (Local Development)](#-getting-started)
7. [Environment Variables](#-environment-variables)
8. [License & Acknowledgments](#-license--acknowledgments)

---

## 🌫️ The Crisis: Winter Thermal Inversions & Toxic Smog

During winter, major metropolitan hubs across South Asia, East Asia, the Salt Lake City Basin, and Central Europe experience severe **radiation fog and ground-level thermal inversions**. 

Under normal atmospheric conditions, air temperature decreases with altitude, allowing warm air rising from the surface to disperse surface emissions into the troposphere. During winter radiation cooling:
1. **The Cold Pool Phenomenon**: Rapid radiative heat loss from the ground cools the surface layer faster than the air above it.
2. **The Atmospheric Cap**: A warm, buoyant inversion layer forms between 100m to 400m altitude. This acts as an impenetrable lid sealing vehicular exhaust, biomass/stubble smoke, industrial aerosols, and road dust directly at ground breathing level.
3. **Severe Human Impact**: Fine particulate matter ($PM_{2.5} \le 2.5\,\mu m$) bypasses nasal cilia, penetrates deep into alveolar sacs, enters the bloodstream, and increases risks of acute asthma, cardiac arrest, stroke, and irreversible infant lung damage.

Everyday families face critical decisions without reliable data:
- *When is it truly safe to open windows without turning the home into a toxic chamber?*
- *Commercial HEPA purifiers cost $300–$800. How can budget-conscious families protect bedrooms and elderly parents?*
- *How much damage do routine household activities (dry sweeping, scented candles, morning running, gas cooking) cause?*

**SmogShield AI** translates complex aerosol physics and atmospheric chemistry into actionable, zero-cost household strategies.

---

## 🔬 Scientific Research & Mathematical Formulations

SmogShield AI integrates peer-reviewed atmospheric research and aerosol physics:

### 1. The Atmospheric Boundary Layer & Thermal Inversion Mechanics
* **Morning Stagnation (06:00 – 10:30)**: Ground radiation cold pool is dense; wind velocity approaches $0\text{--}1\,\text{m/s}$. Boundary layer height $< 150\,\text{m}$. Ambient $PM_{2.5}$ frequently spikes to **$300\text{--}700\,\mu g/m^3$**.
* **Solar Convective Lifting (12:00 – 15:30)**: Solar irradiance heats the surface, breaking the negative temperature gradient. The mixed layer expands to $800\text{--}1500\,\text{m}$, diluting ground particulates. **This represents the only scientifically safe 15-minute cross-ventilation window**.
* **Evening Nocturnal Trap (17:30 – 23:00)**: Sunset collapses the convective boundary layer; cooling traps traffic peak emissions and wood/coal space-heating smoke against the ground.

---

### 2. Official CPCB Indian NAQI Formulation
SmogShield dynamically calculates official Central Pollution Control Board (CPCB) National Air Quality Index sub-indices:

$$I_p = \frac{I_{\text{high}} - I_{\text{low}}}{C_{\text{high}} - C_{\text{low}}} \times (C_p - C_{\text{low}}) + I_{\text{low}}$$

* Supports full 6-tier classification: **Good (0–50)**, **Satisfactory (51–100)**, **Moderate (101–200)**, **Poor (201–300)**, **Very Poor (301–400)**, and **Severe (401–500)**.
* Includes an instant toggle between **🇮🇳 CPCB NAQI** and **🌐 US EPA AQI** in the live telemetry banner.

---

### 3. Berkeley Earth Cigarette Equivalence Formulation
To convey particulate toxicity intuitively without abstract $\mu g/m^3$ numbers, SmogShield incorporates the peer-reviewed **Berkeley Earth particulate-to-cigarette model** (Muller & Rohde, 2015):

$$\text{Cigarettes per Day} = \frac{\text{Daily } PM_{2.5} \text{ Exposure } (\mu g/m^3)}{22\,\mu g/m^3}$$

* A 24-hour exposure to **$110\,\mu g/m^3$** of $PM_{2.5}$ delivers the equivalent internal lung particulate dose of **5 cigarettes per day** to every adult, toddler, and senior inside that environment.
* SmogShield tracks personal exposure reductions and calculates cumulative cigarettes prevented from entering household lungs.

---

### 4. Aerosol Physics: CADR, ACH & 60-Minute Decay Modeling
The app's CADR Purifier Simulator calculates real-time room decontamination based on physical air changes and first-order exponential particulate decay:

#### Room Volume
$$\text{Volume } (ft^3) = \text{Length } (ft) \times \text{Width } (ft) \times \text{Height } (ft)$$

#### Air Changes Per Hour (ACH)
$$\text{ACH} = \frac{\text{CADR } (CFM) \times 60}{\text{Volume } (ft^3)}$$

* **CDC & Harvard IAQ Guideline**: $\ge 5.0\,\text{ACH}$ is required for effective infection and particulate defense in occupied living spaces.
* **Toddler Safe Sleeping Threshold**: Attaining $\le 15\,\mu g/m^3$ steady-state concentration within 40 minutes.

#### 60-Minute Exponential Particulate Decay
$$C(t) = C_{\text{outdoor}} \times e^{-k \cdot t} + C_{\text{background}}$$

where the decay constant $k = \frac{\text{CADR} + \text{Natural Deposition Rate}}{\text{Volume}}$.

| Purifier Configuration | Cost | Effective CADR | Clean Air Speed ($200\,ft^2$ Bedroom) |
| :--- | :---: | :---: | :---: |
| **DIY Corsi-Rosenthal Box** (4x MERV-13 + Box Fan) | **~$45** | **520 CFM** | Safe air in **14 minutes** (ACH 19.5) |
| **Standard Commercial HEPA Purifier** | **~$280** | **280 CFM** | Safe air in **28 minutes** (ACH 10.5) |
| **Budget Compact Filter Unit** | **~$120** | **110 CFM** | Safe air in **62 minutes** (ACH 4.1) |

---

## 🌟 Key Architecture & Core Features

```
+---------------------------------------------------------------------------------------+
|                                    SMOGSHIELD AI                                      |
|                        https://smog-shield-itat.vercel.app/                           |
+---------------------------------------------------------------------------------------+
           |                                                |
  [Client-Side Sensor Telemetry]                 [AI & Aerosol Reasoning Engine]
  - HTML5 Geolocation API (Lat / Lon)            - CPCB Indian NAQI / US EPA Sub-indices
  - 3-Tier Geo-Coder (BigDataCloud + Haversine)  - Berkeley Earth Impact Formulation
  - Live Open-Meteo Air Quality Telemetry API    - Room CADR Aerosol Physics Engine
  - 48h Sliding Window Inversion Model           - Dual Gemini 2.0 Flash + Offline Engine
           |                                                |
           +-----------------------+------------------------+
                                   |
            [User Experience & Public Health Action Modules]
            - 24h & 48h Thermal Inversion Daily Routine Planner (Today / Tomorrow)
            - Commute Smog Corridor Comparison (Home vs. Work/School Delta)
            - DIY Corsi-Rosenthal IAQ Hacks & Zero-Cost Swaps
            - Room CADR Purifier & Toddler Sleeping Simulator
            - Quantified Exposure Calculator (Cigarettes Avoided)
            - 1-Click Printable PDF Winter Smog Defense Plan
            - 1-Click WhatsApp Clean Air Community & Society Bulletin
            - Community Smoke & Burning Incident Reporter
+---------------------------------------------------------------------------------------+
```

### 1. Low-Emission Daily Routine Planner & 48h Forecast
- **Synchronized with Thermal Inversion**: Displays real-time local inversion phase curves alongside a 24-hour timeline.
- **48h Today / Tomorrow Toggle**: Plan morning commutes and school runs the night before.
- **Tonight's Smog Prep Card**: Night-before protocol (door threshold sealing, purifier low-speed configuration, mask preparation).
- **1-Click WhatsApp Alert**: Export beautifully formatted advisory text directly to apartment RWAs, school carpools, and family chats.

### 2. Commute Smog Corridor Comparison
- **Dual-Zone Telemetry**: Compare air quality between your **Home Sanctuary** and **Office / School**.
- **Inversion Delta**: Calculates route exposure differences and recommends transit shielding:
  - *Subway / Metro*: Cuts intake by ~75%.
  - *Car (AC Recirculation ON)*: Blocks ~80% of vehicular exhaust.
  - *Two-Wheeler (N95 Mask)*: -95% filtered particulate intake.

### 3. Indoor Air Quality (IAQ) Hacks & DIY Engineering
- **Corsi-Rosenthal Box Blueprint**: Complete assembly walkthrough for building a 520 CFM air purifier for under $50 using 4x MERV-13 furnace filters and a 20-inch box fan.
- **The 1:00 PM Ventilation Rule**: Explains why early morning ventilation invites hazardous pollution indoors, and provides instructions for safe 15-minute cross-ventilation during boundary layer lifting.
- **Wet Mopping vs. Dry Sweeping**: Scientific comparison highlighting how broom sweeping resuspends toxic heavy metals, while damp microfiber mopping encapsulates particulate matter.
- **Zero Indoor Combustion Protocol**: Details why scented candles, mosquito coils, and incense sticks generate particulate spikes equivalent to burning 2–4 cigarettes in an enclosed space.

### 4. Interactive Room CADR & Toddler Safe-Sleeping Simulator
- **Live Room Dimension Sliders**: Real-time room volume calculations in square feet and cubic feet.
- **Comparative Filter Benchmarks**: Directly pits the DIY Corsi-Rosenthal Box against commercial HEPA air cleaners.
- **Real-Time Decay Curve**: Renders particulate drop-off from 0 to 60 minutes, displaying steady-state $PM_{2.5}$ levels and an indicator for toddler safe-sleeping conditions.

### 5. Household Impact Analytics & 1-Click Printable PDF Plan
- **Berkeley Earth Equivalents Avoided**: Displays the real-time count of cigarette particulate equivalents spared from family lungs.
- **Averted Healthcare Costs**: Estimates savings on outpatient pulmonology visits, bronchodilators, and corticosteroids.
- **Printable A4 Smog Defense Plan**: Browser-side PDF generation (`jspdf`) compiling family emergency protocols, safe ventilation schedules, and medical contacts for refrigerator display.

### 6. Community Smog Shield & Clean Air Haven Network
- **Crowdsourced Smoke Reporter**: Neighborhood reporting for open trash burning, plastic fires, crop residue smoke, and construction dust plumes with GPS coordinates and multi-citizen verification.
- **Clean Air Haven Directory**: Catalog of public municipal libraries, underground metro stations, and civic buildings equipped with central filtration, offering refuge for families without home purifiers.

### 7. Dual-Intelligence AI Copilot (Google Gemini 2.0 Flash)
- **Direct Query Answering**: Delivers clean, symbol-free responses with zero asterisks, markdown hashes, or off-topic preambles.
- **Google Gemini API Integration**: Direct client-side connection to Google Gemini 2.0 Flash and 1.5 Flash:
  - Multi-model automatic fallback.
  - In-app key validation and ping testing.
  - Browser-persisted API key storage with zero server-side leaks.
- **Offline Atmospheric Engine**: Built-in instant response fallback answering mask ratings, vulnerability thresholds, and child protection strategies.

---

## 💻 Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Hosting & Deployment** | Vercel Global Edge CDN | Ultra-fast SSL delivery at [smog-shield-itat.vercel.app](https://smog-shield-itat.vercel.app/) |
| **Frontend Framework** | React 19 + TypeScript | Type-safe declarative UI components |
| **Build Tool** | Vite 8 + Rolldown | Sub-second Hot Module Replacement (HMR) & production bundling |
| **Styling** | Tailwind CSS v4 | High-performance atomic CSS engine |
| **Generative AI** | Google Gemini 2.0 Flash / 1.5 Flash | Multi-turn contextual environmental reasoning |
| **Atmospheric Telemetry** | Open-Meteo Air Quality API | Global satellite & ground sensor telemetry (CORS-enabled) |
| **Reverse Geocoding** | BigDataCloud + OpenStreetMap + Haversine | 3-tier high-availability city resolution |
| **PDF Generation** | jsPDF | Pure client-side A4 emergency plan rendering |
| **Iconography** | Lucide React | Clean, accessible vector UI icons |
| **Micro-Animations** | Canvas Confetti | Gamified habit-reinforcement feedback |

---

## 🔒 Data Sources & Privacy Guarantee

- **Zero Server Tracking**: SmogShield AI has **no backend database** and collects no personal data.
- **Client-Side Geolocation**: GPS coordinates never leave your browser; they are sent directly to public weather APIs via HTTPS.
- **Secure Gemini Key Storage**: Your Google Gemini API key is stored strictly inside your own browser's `localStorage` (or passed via local build environment variables). It is never routed through third-party proxy servers.

---

## 🚀 Getting Started

### Local Development Setup

```bash
# 1. Clone the repository
git clone https://github.com/Poojareddy327/SmogShield.git
cd SmogShield

# 2. Install dependencies
npm install

# 3. (Optional) Configure Gemini API Key
cp .env.example .env
# Edit .env: VITE_GEMINI_API_KEY=AIzaSyYourKeyHere

# 4. Run verification tests
npm test

# 5. Start development server
npm run dev
```

Visit `http://localhost:5173` in your browser.

---

## 🔑 Environment Variables

| Variable | Description | Required? |
| :--- | :--- | :---: |
| `VITE_GEMINI_API_KEY` | Google Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey) | Optional (Can also be entered in app Settings) |

---

## 📄 References & Scientific Acknowledgments

1. **Muller, R. A., & Rohde, R. (2015)**. *Air Pollution and Cigarette Equivalence*. Berkeley Earth.
2. **Central Pollution Control Board (CPCB)**. *National Air Quality Index (NAQI) Technical Guidelines & Breakpoint Standards*. Ministry of Environment, Forest and Climate Change, Govt. of India.
3. **Corsi, R., & Rosenthal, J. (2020)**. *The Corsi-Rosenthal Box: Low-Cost, DIY Indoor Air Filtration for Aerosol Reduction*. UC Davis College of Engineering.
4. **World Health Organization (WHO)**. *Global Air Quality Guidelines: Particulate Matter (PM2.5 and PM10), Ozone, Nitrogen Dioxide, Sulfur Dioxide and Carbon Monoxide*.
5. **U.S. Environmental Protection Agency (EPA)**. *Indoor Air Quality in Homes and the Clean Air Act Guidance on Inversion Layers*.
6. **Open-Meteo Project**. *Free Open-Source Weather & Air Quality API*.

---

<p align="center">
  <b>SmogShield AI</b> — Engineered to keep families, children, and communities breathing safe air during severe winter smog.<br/>
  🌐 <a href="https://smog-shield-itat.vercel.app/">https://smog-shield-itat.vercel.app/</a>
</p>

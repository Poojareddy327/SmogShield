# SmogShield AI — Winter Smog & Clean Air Copilot for Families & Communities

> **A GenAI-powered assistant helping households navigate severe winter smog and urban air pollution with low-emission daily routines, indoor air quality hacks, and direct personal impact tracking.**

---

## 🌫️ The Winter Smog & Inversion Crisis

During winter, cities across the globe (e.g., Delhi-NCR, Lahore, Salt Lake City Basin, Beijing, Krakow, London) suffer from **radiation fog and ground-level thermal inversions**. A dense layer of cold air gets trapped under a warm upper layer, acting like a lid that seals toxic vehicular exhaust, biomass smoke, and industrial particulate matter (PM2.5) right at human breathing level.

Everyday families face impossible questions:
* *Is it safe to send my child to school or let them play outside?*
* *When is it safe to open windows without letting in lethal smog?*
* *Commercial HEPA purifiers cost $300–$800. How can budget-conscious families protect their living rooms and bedrooms?*
* *How do everyday choices (cooking methods, dry sweeping, morning commutes) dramatically spike or mitigate indoor exposure?*

**SmogShield AI** was built to answer these questions with atmospheric science, actionable DIY hacks, and quantified impact metrics.

---

## 🌟 Key Capabilities & Modules

### 1. 📅 Low-Emission Daily Routine Planner (Mapped to Inversion Curves)
* **24-Hour Inversion Curve**: Visualizes when the thermal cold pool is most hazardous (6:00 AM – 10:30 AM) and when solar warming creates a safe dispersion window (12:00 PM – 3:30 PM).
* **Adoptable Daily Swaps**:
  * **Morning Commute**: Shift departure by 30 minutes, switch to subway/metro, or set car AC strictly to *Internal Recirculation* (cuts cabin PM2.5 by 80%).
  * **Morning Fitness**: Shift from outdoor running to indoor training with filtered clean air.
  * **Evening Cooking**: Switch from open gas burners to induction cooktops with a 2-minute chimney exhaust lead time.
  * **Bedtime Sanctuary**: Seal under-door drafts and run a low-noise filter in the bedroom.
* **Instant Impact Feedback**: Every swap calculates the exact PM2.5 exposure avoided (µg/m³) and CO2 emissions prevented.

### 2. 🛠️ Indoor Air Quality (IAQ) Hacks Playbook
* **The Corsi-Rosenthal Box**: Complete step-by-step DIY guide to building a high-CADR (~500+ CFM) air purifier for under $50 using a 20-inch box fan and 4x MERV-13 furnace filters (cleans air 5x faster than commercial $300+ units).
* **The 1:00 PM Ventilation Window**: The science of why opening windows before 11:30 AM or after 5:00 PM floods homes with toxic smog, and how to execute a safe 15-minute cross-ventilation flush.
* **Wet Mopping vs. Dry Sweeping**: Explains why traditional dry brooms aerosolize settled heavy-metal dust, and how damp microfiber cleaning prevents toxic resuspension.
* **Clean Kitchen Protocol**: Cooking ventilation strategies that eliminate indoor PM2.5 spikes of 600–900 µg/m³.
* **Draft Stopper & Weatherstripping**: Stops toxic cold-smog infiltration through door gaps and balcony tracks.
* **Zero Indoor Combustion Rule**: Highlights why burning a single scented candle or incense stick generates PM2.5 equal to smoking 2–4 cigarettes in a sealed room.

### 3. 🎛️ Room CADR & 60-Minute Particulate Decay Simulator
* **Aerosol Physics Modeling**: Enter room dimensions to calculate room volume in cubic feet and square feet.
* **Purifier Benchmark Simulation**: Tests the $45 DIY Corsi-Rosenthal Box (520 CFM) against $300 commercial HEPA units (280 CFM).
* **Metrics**: Air Changes per Hour (ACH), time to safe air (< 25 µg/m³), and steady-state clean air level with safe sleeping indicator for toddlers.

### 4. 🚬 Direct Impact & Berkeley Earth Cigarette Calculator
* **Cigarette Equivalents Avoided**: Using the Berkeley Earth scientific formula (**~22 µg/m³ of PM2.5 over 24 hours ≈ 1 cigarette**), SmogShield calculates the exact number of cigarette equivalents spared from your family's lungs each day!
* **Household Particulates Blocked**: Tracks cumulative micrograms of PM2.5 prevented.
* **CO2 Prevented & Cost Savings**: Quantifies fuel conservation and averted outpatient healthcare/inhaler expenditures.
* **1-Click Download Action Plan (PDF)**: Generates a high-resolution 1-page emergency smog protocol for the family.

### 5. 📍 Live GPS Location & Real-Time Air Quality Telemetry
* **Instant Detection**: Detects your coordinates in <400ms using HTML5 geolocation and Open-Meteo satellite/ground feeds.
* **Dynamic Inversion Curve**: Automatically computes local inversion risks and ventilation windows for your exact location.

### 6. 🛡️ Community Smog Shield & Clean Air Haven Network
* **Crowdsourced Incident Reporter**: Citizens can report open waste/plastic burning, stubble smoke, and heavy construction dust plumes with neighborhood geo-tagging and community verification.
* **Public Clean Air Refuges Directory**: Highlights public libraries, metro hubs, and municipal centers with verified HEPA filtration for individuals who lack home air purifiers.

### 7. 💬 Ask SmogShield Copilot (Dual-Mode Intelligence)
* **Instant Offline Eco-Engine**: Delivers immediate, science-backed guidance on mask ratings (N95 vs surgical vs cloth), toddler protection, filter materials, and symptoms.
* **Live Google Gemini API Connection**: Supply an optional Google Gemini API key in **Settings** to activate live Gemini models (`gemini-2.0-flash`, `gemini-1.5-pro`) for dynamic multi-turn environmental reasoning.

---

## 🏃 Quick Start & Development

```bash
# 1. Install dependencies
npm install

# 2. Run verification test suite
npx tsx test-aeroguard.mjs

# 3. Start development server
npm run dev

# 4. Build for production
npm run build
```

Open **`http://localhost:5173`** in your browser.

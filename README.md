<div align="center">

# 🌸 Telkom University LMS Custom UI (`CeLOE Glass Overhaul`)

**A zero-dependency, client-side glassmorphism & productivity overhaul for Moodle LMS (Edwiser RemUI) at Telkom University.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Cloudflare_Pages-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://telkom-university-lms-custom-ui.pages.dev/)
[![Vanilla JS](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)
[![CSS3 Glassmorphism](https://img.shields.io/badge/UI-Glassmorphism-CF4F76?style=for-the-badge&logo=css3&logoColor=white)](#)
[![Web Audio API](https://img.shields.io/badge/Audio-Web_Audio_Synth-9E3354?style=for-the-badge)](#)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-38A889?style=for-the-badge)](#)

[**🌐 Live Demo**](https://telkom-university-lms-custom-ui.pages.dev/) • [**📥 LMS Installation**](./docs/INSTALLATION.md) • [**✨ Features & Architecture**](./docs/FEATURES.md) • [**⚙️ Configuration**](./docs/CONFIGURATION.md)

</div>

---

## 🎯 Overview

**Telkom University LMS Custom UI** transforms a standard Moodle (Edwiser RemUI) academic dashboard into a modern, high-craft frosted glass workspace—engineered entirely on the client side without requiring administrator privileges, browser extensions, or external libraries.

👉 **Try the interactive preview right in your browser:** **[https://telkom-university-lms-custom-ui.pages.dev/](https://telkom-university-lms-custom-ui.pages.dev/)**

---

## 🖼️ Visual Showcase

### 🌙 Velvet Dark Mode (Night Shift Glass)
![Velvet Dark Mode](./assets/hero-velvet.png)

### ☀️ Rose Silk Mode (Daylight Frosted Glass)
![Rose Silk Mode](./assets/hero-silk.png)

<details>
<summary><b>📸 Click to view Productivity & Command Palette Screenshots</b></summary>
<br>

| Inter-Knot Command Palette (`Alt + K`) | Spook Shack Sticky Notes & JSON Vault |
| :---: | :---: |
| ![Command Palette](./assets/command-palette.png) | ![Sticky Notes Board](./assets/sticky-notes.png) |

</details>

---

## ⚡ Core Highlights

| Module | Key Capability | Technical Implementation |
| :--- | :--- | :--- |
| **⏳ Hollow Threat Alert** | Real-time countdown pill & browser tab alert (`<48h` / `<24h`) | `MutationObserver` + custom date-parsing heuristics |
| **⌘ Inter-Knot Palette** | Keyboard-driven quick launcher (`Alt + K` / `Ctrl + K`) | Dynamic DOM course indexing & fuzzy search filtering |
| **🤿 Hollow Dive & Zen** | `25/5m` & `50/10m` Pomodoro timer with daily streak | `localStorage` state persistence + CSS focus dimming |
| **📻 Hollow Radio & SFX** | Offline ambient soundscapes & tactile UI audio feedback | Procedural synthesis via native **Web Audio API** |
| **📌 Spook Shack Vault** | Color-coded, pinnable sticky notes with `.json` backup | Client-side Blob & `FileReader` serialization |
| **🎨 Dual-Theme Stage** | Instant switch between **Rose Silk** & **Velvet Dark** | CSS Custom Properties + 60fps `requestAnimationFrame` parallax |

---

## 📚 Documentation

Explore the dedicated guides below for setup, architecture details, and customization:

* **[📥 LMS Installation Guide (`docs/INSTALLATION.md`)](./docs/INSTALLATION.md)** — How to inject the single-file bundle into your Moodle / CeLOE dashboard using a standard HTML block.
* **[✨ Features & Engineering (`docs/FEATURES.md`)](./docs/FEATURES.md)** — Deep dive into every interactive widget, keyboard shortcut, and browser API used in the project.
* **[⚙️ Configuration Reference (`docs/CONFIGURATION.md`)](./docs/CONFIGURATION.md)** — Complete breakdown of `src/config.js` to customize wallpapers, color tokens, quotes, and alert thresholds.

---

## 🏗️ Repository Structure

```text
telkom-university-lms-custom-ui/
├── docs/
│   ├── INSTALLATION.md     # Moodle / CeLOE deployment guide
│   ├── FEATURES.md         # Detailed feature & technical documentation
│   └── CONFIGURATION.md    # src/config.js customization manual
├── src/
│   ├── config.js           # Centralized visual tokens, wallpapers & feature flags
│   ├── styles.css          # Glassmorphism styles, keyframe animations & RemUI overrides
│   └── main.js             # Core DOM engine, Web Audio synth, Canvas & Command Palette
├── assets/                 # Wallpapers & showcase screenshots
├── index.html              # Standalone Moodle RemUI DOM mockup (deployed on Cloudflare Pages)
└── README.md
```

---

## 🛠️ Local Development

```bash
git clone [https://github.com/kep1nZip/telkom-university-lms-custom-ui.git](https://github.com/kep1nZip/telkom-university-lms-custom-ui.git)
cd telkom-university-lms-custom-ui
```

Open `index.html` with **VS Code Live Server** or any local static server (`npx serve .`).

---

<div align="center">
  <sub>Engineered by <a href="https://github.com/kep1nZip">kep1nZip</a> • Creative Frontend & Browser Engineering</sub>
</div>
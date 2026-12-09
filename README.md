<div align="center">

# 🌸 Telkom University LMS Custom UI (`CeLOE Glass Overhaul`)

**A zero-dependency, client-side glassmorphism & productivity overhaul for Moodle LMS (Edwiser RemUI) at Telkom University.**

[![Vanilla JS](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)
[![CSS3 Glassmorphism](https://img.shields.io/badge/UI-Glassmorphism-CF4F76?style=for-the-badge&logo=css3&logoColor=white)](#)
[![Web Audio API](https://img.shields.io/badge/Audio-Web_Audio_Synth-9E3354?style=for-the-badge)](#)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-38A889?style=for-the-badge)](#)

[Live Local Demo](#local-demo) • [LMS Installation](#lms-installation) • [Features](#-interactive-feature-explorer) • [Configuration](#%EF%B8%8F-customization)

</div>

---

## 🖼️ Visual Showcase

### 🌙 Velvet Dark Mode (Default Night Shift)
![Velvet Dark Preview](./assets/hero-velvet.png)

<details>
<summary><b>☀️ Click to compare: Rose Silk Mode & Inter-Knot Command Palette</b></summary>
<br>

| Rose Silk (Light Frosted Glass) | Inter-Knot Command Palette (`Alt + K`) |
| :---: | :---: |
| ![Rose Silk Preview](./assets/hero-silk.png) | ![Command Palette Preview](./assets/command-palette.png) |

</details>

---

## ✨ Interactive Feature Explorer

Click each module below to inspect the engineering behind it:

<details open>
<summary><b>1. ⏳ Real-Time Deadline Scanner & Hollow Threat Alert</b></summary>

- Dynamically observes Moodle's asynchronous timeline DOM via **`MutationObserver`** and parses date headers (`Today`, `Tomorrow`, or standard date strings).
- Displays a live countdown pill in the hero header and updates the browser tab title (`⚠️ [Deadline <48j]`) when a task is approaching.
- Triggers a high-contrast **Hollow Threat** visual alert when remaining time drops below 24 hours.
</details>

<details>
<summary><b>2. ⌘ Inter-Knot Command Palette (<code>Alt + K</code> / <code>Ctrl + K</code>)</b></summary>

- Keyboard-first quick launcher with arrow-key navigation and fuzzy filtering.
- Jump directly to any enrolled course, toggle dark/light themes, start a focus timer, or export sticky notes without touching the mouse.
</details>

<details>
<summary><b>3. 🤿 Hollow Dive Pomodoro & 🧘 Zen Mode</b></summary>

- Built-in **`25/5m`** and **`50/10m`** focus timer with a daily streak counter persisted in `localStorage`.
- **Zen Mode** dims secondary announcements and course grids so your eyes stay locked on upcoming deadlines and active notes.
</details>

<details>
<summary><b>4. 📻 Offline Hollow Radio & Procedural UI SFX (Web Audio API)</b></summary>

- Synthesizes three ambient soundscapes (*Warm Rose Pad*, *Rain & Glass*, and *Lo-Fi Pulse*) plus subtle terminal click/chime feedback purely in code using **`AudioContext`**, **`OscillatorNode`**, and **`BiquadFilterNode`**—zero external `.mp3` files required.
</details>

<details>
<summary><b>5. 📌 Spook Shack Sticky Notes & JSON Vault</b></summary>

- Color-coded, pinnable sticky notes board injected directly below the LMS timeline.
- Supports one-click **`.json` Vault Export & Import** for portable backups across browsers.
</details>

---

## 🏗️ Project Architecture

```text
telkom-lms-glass-ui/
├── index.html          # Standalone Moodle RemUI DOM mockup for local preview
├── src/
│   ├── config.js       # Centralized theme colors, wallpapers, quotes & feature flags
│   ├── styles.css      # Glassmorphism tokens, keyframe animations & RemUI overrides
│   └── main.js         # Core engine (DOM injection, Web Audio, Canvas, Command Palette)
├── assets/             # Wallpapers & README showcase screenshots
└── README.md
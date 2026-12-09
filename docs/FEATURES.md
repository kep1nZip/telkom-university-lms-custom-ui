# ✨ Features & Technical Architecture

[← Back to README](../README.md) • [📥 Installation](./INSTALLATION.md) • [⚙️ Configuration](./CONFIGURATION.md)

A detailed breakdown of the interactive modules and browser APIs powering **Telkom University LMS Custom UI**.

---

## 1. Adaptive Dual-Theme & Depth Parallax Stage
* **Rose Silk & Velvet Dark:** Switches smoothly between a bright frosted-rose aesthetic and a high-contrast dark mode (`localStorage` persisted under `celoe_rose_mode`).
* **60fps Mouse Parallax:** Tracks pointer coordinates via passive `mousemove` events throttled with `requestAnimationFrame`, updating CSS custom properties (`--bg-px`, `--bg-py`) on GPU-accelerated `translate3d` layers.
* **Ambient Canvas Fireflies:** Renders floating rose and ivory light particles on a full-screen `<canvas>` overlay that automatically pauses when `document.hidden` is true to save CPU/battery.

---

## 2. Live Deadline Scanner & Hollow Threat Alert
* **Asynchronous DOM Scanning:** Moodle's timeline loads events dynamically via AJAX. The scanner inspects `[data-region="event-list-content"]` and parses relative headers (`Today`, `Tomorrow`) as well as full calendar dates.
* **Dynamic Browser Tab Alert:** Automatically updates `document.title` to `⚠️ [Deadline <48j] Dashboard` when a submission is due within 48 hours.
* **Hollow Threat Mode (`<24h`):** Activates a pulsing crimson badge on the hero banner and swaps the companion's dialogue to an urgent reminder. Clicking the countdown pill smoothly scrolls directly to the corresponding timeline item.

---

## 3. Inter-Knot Command Palette (`Alt + K` / `Ctrl + K`)
A keyboard-first productivity launcher modeled after modern developer tools:
* **Course Indexing:** Automatically scrapes `.dashboard-card a.coursename` links from your dashboard so you can jump to any course in two keystrokes.
* **Quick Actions:** Trigger Pomodoro sessions, toggle Zen Mode, switch themes, create sticky notes, or export backups.
* **Keyboard Controls:** Supports `ArrowUp`, `ArrowDown`, `Enter`, and `Escape`.

---

## 4. Hollow Dive Pomodoro & Spook Shack Zen Mode
* **Focus Timer & Streak:** Toggle between **`25/5m`** and **`50/10m`** focus/break cycles. Completing a focus block triggers a Web Audio chime, spawns falling rose petals, and increments your daily streak (`celoe_hollow_dive_streak_v15`).
* **Zen Mode:** Applies `opacity: 0.22` and subtle blur to secondary announcements and course cards while highlighting the **Timeline** and **Sticky Notes** blocks.

---

## 5. Procedural Web Audio Engine (Hollow Radio & UI SFX)
Built entirely with the native **Web Audio API** (`AudioContext`)—requiring zero external audio files:
* **Hollow Radio:**
  * 🌸 *Warm Rose Pad:* Detuned sine/triangle oscillator chord passed through a `520Hz` low-pass filter.
  * 🌧️ *Rain & Glass:* White-noise `AudioBufferSourceNode` shaped with a `780Hz` bandpass filter.
  * 🎧 *Lo-Fi Pulse:* Generative 4-chord progression with soft attack/release gain envelopes.
* **Tactile UI SFX:** Micro-synthesized click, whoosh, and chime feedback on button interactions.

---

## 6. Horizontal Agent Dossier & Spook Shack Vault
* **Interactive Dossier Card:** Features 3D perspective hover tilt (`rotateX`/`rotateY` + dynamic radial sheen), switchable mood presets (*Smug*, *Chill*, *Hype*, *Sleepy*), and tabbed specs (*Agent Bio*, *W-Engine & Titles*, *Inter-Knot Links*).
* **Sticky Notes & JSON Vault:** Create, color-code, pin, and edit notes in real time. Includes one-click `.json` export and import via the File & Blob APIs.
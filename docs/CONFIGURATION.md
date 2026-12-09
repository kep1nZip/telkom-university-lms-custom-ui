# ⚙️ Configuration Reference (`src/config.js`)

[← Back to README](../README.md) • [📥 Installation](./INSTALLATION.md) • [✨ Features](./FEATURES.md)

All visual tokens, wallpapers, character presets, and alert thresholds are centralized inside `window.CELOE_THEME_CONFIG` in `src/config.js`.

---

## 1. Branding & Wallpapers

| Property | Type | Description |
| :--- | :--- | :--- |
| `customLogoUrl` | `string` | Custom image/GIF URL replacing the default Moodle navbar logo. |
| `customLogoHeight` | `string` | CSS height value for the navbar logo (default: `"38px"`). |
| `customLogoHref` | `string` | Destination link when clicking the custom navbar logo. |
| `wallpaperSilk` | `string` | Background image path/URL for **Rose Silk** (light) mode. |
| `wallpaperVelvet` | `string` | Background image path/URL for **Velvet Dark** mode. |
| `silkPos` / `velvetPos` | `string` | CSS `background-position` alignment (e.g., `"center 30%"`). |
| `silkZoom` / `velvetZoom` | `number` | Base scale multiplier for each wallpaper layer (default: `1.0`). |
| `parallaxDepth` | `number` | Maximum pixel offset for mouse-driven parallax (`0` to disable). |

---

## 2. Identity & Color Tokens

```javascript
userName: "Student Explorer",
subtitle: "Informatics • Telkom University",
primary: "#cf4f76",
primaryDark: "#9e3354",
primaryLight: "#ff85a9",
ivory: "#FFFDF7",
```

These values are injected directly into CSS custom properties (`--rose-primary`, `--rose-dark`, `--rose-light`, `--ivory`) at runtime.

---

## 3. Productivity & Alert Thresholds

| Property | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `hollowAlert.enabled` | `boolean` | `true` | Enables timeline scanning and the hero countdown pill. |
| `hollowAlert.urgentHours` | `number` | `24` | Hours remaining before triggering pulsing crimson threat styling. |
| `hollowAlert.tabAlertHours` | `number` | `48` | Hours remaining before prepending `⚠️` to the browser tab title. |
| `hollowDive.presets` | `array` | `25/5m`, `50/10m` | Focus and break durations (in minutes) for the Pomodoro timer. |
| `hollowRadio.defaultVolume` | `number` | `0.25` | Initial Web Audio master gain (`0.0` to `0.8`). |

---

## 4. Ambient Visual & Audio Effects

```javascript
ambientFx: {
    firefliesDefault: true,   // Toggle floating HTML5 Canvas particles
    fireflyCount: 24,         // Particle density on screen
    cursorTrailDefault: true, // Toggle custom glass cursor ring
    uiSfxDefault: true        // Toggle Web Audio UI click/chime sounds
}
```

---

## 5. Agent Dossier, Sticky Notes & Companion

* **`charCard.enabled`:** Set to `false` to hide the horizontal character dossier card beneath the hero banner.
* **`charCard.tilt3D`:** Set to `false` to disable perspective 3D hover rotation on the dossier card.
* **`charCard.moods`:** Customize the accent hex color, glow RGBA, badge label, and quote pool for each mood pill (`smug`, `chill`, `hype`, `sleepy`).
* **`charCard.interKnotLinks`:** Configure the 6 quick-access portal cards under the *Inter-Knot Links* tab.
* **`stickyNotes.defaultNotes`:** Starter notes loaded on first visit before the user creates their own notes in `localStorage`.
* **`kamanosuke.enabled`:** Set to `false` to hide the floating bottom-right corner companion widget.
# ⚙️ Configuration Reference (`src/config.js`)

[← Back to README](../README.md) • [📥 Installation](./INSTALLATION.md) • [✨ Features](./FEATURES.md)

All visual tokens, wallpapers, character presets, and alert thresholds are centralized inside `window.CELOE_THEME_CONFIG` in `src/config.js`.

---

## 1. Branding & Wallpapers

| Property | Type | Description |
| :--- | :--- | :--- |
| `customLogoUrl` | `string` | Custom image/GIF URL replacing the default Moodle navbar logo. |
| `customLogoHeight` | `string` | CSS height value for the navbar logo (default: `"38px"`). |
| `wallpaperSilk` | `string` | Background image path/URL for **Rose Silk** (light) mode. |
| `wallpaperVelvet` | `string` | Background image path/URL for **Velvet Dark** mode. |
| `silkPos` / `velvetPos` | `string` | CSS `background-position` alignment (e.g., `"center 30%"`). |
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
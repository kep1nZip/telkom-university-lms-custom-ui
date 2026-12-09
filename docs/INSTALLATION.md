---

### 2. `docs/INSTALLATION.md` (Panduan Pemasangan di CeLOE / Moodle)

```markdown
# 📥 LMS Installation Guide

[← Back to README](../README.md) • [✨ Features](./FEATURES.md) • [⚙️ Configuration](./CONFIGURATION.md)

This overhaul runs 100% on the client side inside your browser session. You do **not** need Moodle administrator access or browser extensions—only permission to add a **Text (HTML)** block on your personal LMS Dashboard.

---

## Step 1: Prepare the Single-File Bundle

Moodle's HTML block accepts inline `<style>` and `<script>` tags inside a single block. To create your single-file bundle from this repository:

1. Copy the contents of `src/styles.css` inside a `<style> ... </style>` tag.
2. Copy the contents of `src/config.js` followed by `src/main.js` inside a `<script> ... </script>` tag.
3. Ensure `wallpaperSilk` and `wallpaperVelvet` in `config.js` point to publicly accessible image URLs (such as GitHub Raw URLs) rather than local `../assets/` paths.

---

## Step 2: Inject into Moodle / CeLOE Dashboard

1. Log in to your **CeLOE / Moodle Dashboard** (`/my/`).
2. Toggle **Edit mode** **ON** (usually located in the top-right corner of the navbar).
3. Click **Add a block** and select **Text** (or **HTML**).
4. Drag the newly created block to the **very bottom** of the dashboard layout.
   > **Why the bottom?** The stylesheet includes `body:not(.editing) .block_html:last-of-type { display: none !important; }` so the host block container becomes completely invisible once you exit Edit mode.
5. Open the block's **Action menu (⚙️)** → **Configure block**.
6. In the rich text editor toolbar, click the **HTML Source (`</>`)** button to switch to raw HTML mode.
7. Paste your combined `<style>...</style>` and `<script>...</script>` snippet.
8. Click **Save changes**, then toggle **Edit mode** **OFF**.

---

## Troubleshooting

* **Styles look partially overridden:** Hard-refresh the page (`Ctrl + Shift + R`) so the browser clears cached RemUI CSS rules.
* **Need to edit or remove the theme later:** Turn **Edit mode** back **ON**—the host HTML block at the bottom of the page will automatically reappear so you can edit or delete it.
* **Background image not showing:** Make sure the image host allows cross-origin embedding (GitHub Raw `raw.githubusercontent.com` works reliably without hotlink blocks).
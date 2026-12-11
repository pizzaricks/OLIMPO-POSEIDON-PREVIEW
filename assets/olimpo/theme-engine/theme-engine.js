/**
 * OLIMPO NEXUS — Theme Engine (foundation)
 * Visual-only contract: never reads or writes business data, calculations,
 * formulas, module state, API payloads, or card values.
 */
const VISUAL_KEYS = {
  "--ol-theme-bg-desktop": "backgrounds.desktop.src",
  "--ol-theme-bg-mobile": "backgrounds.mobile.src",
  "--ol-theme-card-bg": "tokens.cards.background",
  "--ol-theme-card-border": "tokens.cards.border",
  "--ol-theme-card-radius": "tokens.cards.radius",
  "--ol-theme-card-shadow": "tokens.cards.shadow",
  "--ol-theme-text": "tokens.colors.text",
  "--ol-theme-muted": "tokens.colors.muted",
  "--ol-theme-accent": "tokens.colors.accent",
  "--ol-theme-surface": "tokens.colors.surface",
  "--ol-theme-overlay": "tokens.effects.overlay"
};

function readPath(object, path) {
  return path.split(".").reduce((value, key) => value == null ? undefined : value[key], object);
}

function safeCssValue(value) {
  if (typeof value !== "string") return null;
  const v = value.trim();
  if (!v || /[;{}]|url\s*\(/i.test(v)) return null;
  return v;
}

function safeImageUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  const v = value.trim();
  // Theme assets must be relative repository paths or same-origin URLs.
  if (/^(https?:)?\/\//i.test(v) || /^data:/i.test(v) || v.startsWith("javascript:")) return null;
  if (v.split("/").includes("..")) return null;
  return v;
}

export function applyTheme(theme, root = document.documentElement) {
  if (!theme || theme.contractVersion !== 1 || !theme.id || !root?.style) {
    throw new Error("Pacote de tema inválido ou incompatível.");
  }

  const applied = [];
  for (const [cssVar, path] of Object.entries(VISUAL_KEYS)) {
    const raw = readPath(theme, path);
    if (raw == null) continue;

    const value = cssVar.includes("bg-")
      ? (safeImageUrl(raw) ? `url("${safeImageUrl(raw)}")` : null)
      : safeCssValue(String(raw));

    if (value == null) continue;
    root.style.setProperty(cssVar, value);
    applied.push(cssVar);
  }

  root.dataset.olTheme = theme.id;
  root.dataset.olThemeVersion = String(theme.version || "0.1.0");
  return { themeId: theme.id, applied };
}

export function clearTheme(root = document.documentElement) {
  if (!root?.style) return;
  for (const key of Object.keys(VISUAL_KEYS)) root.style.removeProperty(key);
  delete root.dataset.olTheme;
  delete root.dataset.olThemeVersion;
}

/**
 * Desktop/mobile images are one paired background asset set.
 * CSS chooses the matching file by viewport; users select the theme once.
 */

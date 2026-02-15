import {
  AA_MIN_RATIO,
  FALLBACK_SEMANTIC_SEEDS,
  ON_BRAND_TEXT_CANDIDATES,
  SEMANTIC_SEED_KEYS
} from "./constants.js";

export function escapeHtml(input) {
  return String(input)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function hasOwn(target, key) {
  return Object.prototype.hasOwnProperty.call(target, key);
}

export function isColorLiteral(value) {
  return /^(#|rgba?\(|hsla?\()/i.test(String(value));
}

export function normalizeColor(value) {
  const normalized = String(value ?? "-");
  return normalized.startsWith("#") ? normalized.toUpperCase() : normalized;
}

export function normalizeHexInput(input) {
  const value = String(input ?? "").trim();
  if (!value) return null;
  const stripped = value.replace(/^#/, "");

  if (/^[0-9a-fA-F]{3}$/.test(stripped)) {
    return `#${stripped
      .split("")
      .map((char) => char + char)
      .join("")
      .toUpperCase()}`;
  }
  if (/^[0-9a-fA-F]{6}$/.test(stripped)) {
    return `#${stripped.toUpperCase()}`;
  }
  return null;
}

export function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function normalizeHue(hue) {
  return ((hue % 360) + 360) % 360;
}

export function getThemeMaps(spec, themeName) {
  const theme = spec.themes?.[themeName] ?? {};
  return {
    primitives: theme.primitives ?? theme.raw ?? {},
    roles: theme.roles ?? theme.semantic ?? {}
  };
}

export function getPrimitiveUsageMap(spec) {
  return spec.usage?.primitives ?? spec.usage?.raw ?? {};
}

export function getRoleUsageMap(spec) {
  return spec.usage?.roles ?? spec.usage?.semantic ?? {};
}

export function getComponentSpecs(spec) {
  return spec.componentMatrix ?? spec.components ?? [];
}

export function buildOrderedUnionKeys(primary, secondary) {
  const result = [...Object.keys(primary)];
  Object.keys(secondary).forEach((key) => {
    if (!hasOwn(primary, key)) result.push(key);
  });
  return result;
}

export function parseHex(hex) {
  const matched = String(hex).trim().match(/^#([0-9a-f]{6})$/i);
  if (!matched) return null;
  const value = matched[1];
  return [0, 2, 4].map((index) => parseInt(value.slice(index, index + 2), 16));
}

export function rgbToHex(rgb) {
  const hex = rgb
    .map((channel) => Math.round(clamp(channel, 0, 255)).toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
  return `#${hex}`;
}

export function mixHex(baseHex, targetHex, ratio) {
  const base = parseHex(normalizeHexInput(baseHex) ?? "");
  const target = parseHex(normalizeHexInput(targetHex) ?? "");
  if (!base || !target) return normalizeColor(baseHex);

  const weight = clamp(ratio, 0, 1);
  const mixed = base.map((channel, index) => channel + (target[index] - channel) * weight);
  return rgbToHex(mixed);
}

export function tint(hex, ratio) {
  return mixHex(hex, "#FFFFFF", ratio);
}

export function shade(hex, ratio) {
  return mixHex(hex, "#000000", ratio);
}

export function rgbToHsl(rgb) {
  const [r, g, b] = rgb.map((channel) => channel / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;

  let h = 0;
  if (delta !== 0) {
    if (max === r) {
      h = ((g - b) / delta) % 6;
    } else if (max === g) {
      h = (b - r) / delta + 2;
    } else {
      h = (r - g) / delta + 4;
    }
    h *= 60;
    if (h < 0) h += 360;
  }

  const l = (max + min) / 2;
  const s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
  return { h, s, l };
}

export function rgbToHsv(rgb) {
  const [r, g, b] = rgb.map((channel) => channel / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;

  let h = 0;
  if (delta !== 0) {
    if (max === r) h = ((g - b) / delta) % 6;
    else if (max === g) h = (b - r) / delta + 2;
    else h = (r - g) / delta + 4;
    h *= 60;
    if (h < 0) h += 360;
  }

  const s = max === 0 ? 0 : delta / max;
  const v = max;
  return { h, s, v };
}

export function hslToHex(hue, saturation, lightness) {
  if (window.chroma && typeof window.chroma === "function") {
    try {
      return normalizeHexInput(
        window.chroma.hsl(normalizeHue(hue), clamp(saturation, 0, 1), clamp(lightness, 0, 1)).hex()
      );
    } catch {
      // chroma 不可用时回退到本地 HSL->RGB。
    }
  }

  const h = normalizeHue(hue);
  const s = clamp(saturation, 0, 1);
  const l = clamp(lightness, 0, 1);
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;

  let r = 0;
  let g = 0;
  let b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];

  return rgbToHex([(r + m) * 255, (g + m) * 255, (b + m) * 255]);
}

export function readHsvFromHex(hex) {
  const normalized = normalizeHexInput(hex);
  if (!normalized) return null;

  if (window.chroma && typeof window.chroma === "function") {
    try {
      const [h, s, v] = window.chroma(normalized).hsv();
      return {
        h: Number.isFinite(h) ? normalizeHue(h) : 0,
        s: Number.isFinite(s) ? clamp(s, 0, 1) : 0,
        v: Number.isFinite(v) ? clamp(v, 0, 1) : 1
      };
    } catch {
      // 回退到本地 RGB->HSV 转换，避免 chroma 异常导致控件失效。
    }
  }

  const rgb = parseHex(normalized);
  if (!rgb) return null;
  const hsv = rgbToHsv(rgb);
  return {
    h: normalizeHue(hsv.h),
    s: clamp(hsv.s, 0, 1),
    v: clamp(hsv.v, 0, 1)
  };
}

export function hsvToHex(hue, saturation, value) {
  if (window.chroma && typeof window.chroma === "function") {
    try {
      return normalizeHexInput(window.chroma.hsv(normalizeHue(hue), clamp(saturation, 0, 1), clamp(value, 0, 1)).hex());
    } catch {
      // chroma 不可用时回退到本地转换。
    }
  }

  const h = normalizeHue(hue);
  const s = clamp(saturation, 0, 1);
  const v = clamp(value, 0, 1);

  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;

  let r = 0;
  let g = 0;
  let b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];

  return rgbToHex([(r + m) * 255, (g + m) * 255, (b + m) * 255]);
}

/**
 * 边界处理：数值格式支持用户输入中的临时态（空值/非法值），
 * 仅在输入完整且可解析时触发颜色同步，避免编辑过程出现抖动。
 */
export function readChannelInput(inputElement, min, max) {
  const raw = String(inputElement?.value ?? "").trim();
  if (!raw) return null;
  const numeric = Number(raw);
  if (!Number.isFinite(numeric)) return null;
  return clamp(numeric, min, max);
}

export function srgbToLinear(channel) {
  const v = channel / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
}

export function luminance(rgb) {
  const [r, g, b] = rgb.map(srgbToLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatioHex(bgHex, fgHex) {
  const bg = parseHex(bgHex);
  const fg = parseHex(fgHex);
  if (!bg || !fg) return null;
  const bgLum = luminance(bg);
  const fgLum = luminance(fg);
  const [light, dark] = bgLum >= fgLum ? [bgLum, fgLum] : [fgLum, bgLum];
  return (light + 0.05) / (dark + 0.05);
}

export function getMinContrastAgainstBackgrounds(foregroundHex, backgroundHexes) {
  const ratios = backgroundHexes
    .map((backgroundHex) => contrastRatioHex(backgroundHex, foregroundHex))
    .filter((ratio) => ratio !== null);
  return ratios.length > 0 ? Math.min(...ratios) : 0;
}

export function pickBestTextColor(backgroundHexes, candidateHexes, minRatio) {
  let bestCandidate = candidateHexes[0];
  let bestScore = -1;

  candidateHexes.forEach((candidateHex) => {
    const minContrast = getMinContrastAgainstBackgrounds(candidateHex, backgroundHexes);
    const score = minContrast >= minRatio ? 100 + minContrast : minContrast;
    if (score > bestScore) {
      bestScore = score;
      bestCandidate = candidateHex;
    }
  });

  return bestCandidate;
}

/**
 * 关键逻辑：当语义前景对比不足时，沿指定方向（提亮/加深）迭代修正，
 * 保证输出 token 是确定性的可追溯结果，而不是组件局部补丁。
 */
export function ensureForegroundContrastOnBackgrounds(seedForeground, backgroundHexes, minRatio, direction) {
  const normalizedSeed = normalizeHexInput(seedForeground);
  if (!normalizedSeed) return normalizeColor(seedForeground);

  let bestForeground = normalizedSeed;
  let bestContrast = getMinContrastAgainstBackgrounds(bestForeground, backgroundHexes);
  if (bestContrast >= minRatio) return bestForeground;

  for (let step = 1; step <= 32; step += 1) {
    const ratio = (step / 32) * 0.9;
    const candidate = direction === "lighter" ? tint(normalizedSeed, ratio) : shade(normalizedSeed, ratio);
    const candidateContrast = getMinContrastAgainstBackgrounds(candidate, backgroundHexes);

    if (candidateContrast > bestContrast) {
      bestContrast = candidateContrast;
      bestForeground = candidate;
    }
    if (candidateContrast >= minRatio) {
      return candidate;
    }
  }

  return bestForeground;
}

export function ensureBackgroundContrastWithText(seedBackground, textHex, minRatio, direction) {
  const normalizedSeed = normalizeHexInput(seedBackground);
  const normalizedText = normalizeHexInput(textHex);
  if (!normalizedSeed || !normalizedText) return normalizeColor(seedBackground);

  let bestBackground = normalizedSeed;
  let bestContrast = contrastRatioHex(bestBackground, normalizedText) ?? 0;
  if (bestContrast >= minRatio) return bestBackground;

  for (let step = 1; step <= 32; step += 1) {
    const ratio = (step / 32) * 0.9;
    const candidate = direction === "lighter" ? tint(normalizedSeed, ratio) : shade(normalizedSeed, ratio);
    const candidateContrast = contrastRatioHex(candidate, normalizedText) ?? 0;

    if (candidateContrast > bestContrast) {
      bestContrast = candidateContrast;
      bestBackground = candidate;
    }
    if (candidateContrast >= minRatio) {
      return candidate;
    }
  }

  return bestBackground;
}

export function chooseDarkAccentToken(candidateMap, backgroundHexes, minRatio) {
  let bestToken = Object.keys(candidateMap)[0];
  let bestScore = -1;

  Object.entries(candidateMap).forEach(([tokenName, tokenHex]) => {
    const minContrast = getMinContrastAgainstBackgrounds(tokenHex, backgroundHexes);
    const score = minContrast >= minRatio ? 100 + minContrast : minContrast;
    if (score > bestScore) {
      bestScore = score;
      bestToken = tokenName;
    }
  });

  return bestToken;
}

export function isRedHue(hue) {
  return hue >= 345 || hue <= 20;
}

export function normalizeSeedMap(rawSeedMap) {
  const normalized = {
    success: null,
    warning: null,
    error: null,
    info: null
  };

  SEMANTIC_SEED_KEYS.forEach((key) => {
    normalized[key] = normalizeHexInput(rawSeedMap?.[key]);
  });

  return normalized;
}

/**
 * 边界处理：默认语义色优先从 token 规范读取，缺失时回退到内置兜底值，
 * 保证基础/专业模式下所有字段都始终有可见默认值。
 */
export function buildDefaultSemanticSeeds(spec) {
  const lightPrimitives = getThemeMaps(spec, "light").primitives;
  const roleLookup = {
    success: "feedback.success.fg",
    warning: "feedback.warning.fg",
    error: "feedback.error.fg",
    info: "feedback.info.fg"
  };
  const defaults = { ...FALLBACK_SEMANTIC_SEEDS };

  SEMANTIC_SEED_KEYS.forEach((key) => {
    const fromPrimitive = normalizeHexInput(lightPrimitives[`state.${key}.fg`]);
    const fromRole = normalizeHexInput(resolveToken(spec, "light", roleLookup[key]).color);
    defaults[key] = fromPrimitive || fromRole || defaults[key];
  });

  return defaults;
}

export function mergeSeedMapWithDefaults(seedMap, defaultSeedMap) {
  const normalized = normalizeSeedMap(seedMap);
  const normalizedDefaults = normalizeSeedMap(defaultSeedMap);
  return SEMANTIC_SEED_KEYS.reduce((accumulator, key) => {
    accumulator[key] = normalized[key] || normalizedDefaults[key] || FALLBACK_SEMANTIC_SEEDS[key];
    return accumulator;
  }, {});
}

export function applySemanticSeedOverride(lightPrimitives, darkPrimitives, semanticName, seedHex) {
  const normalizedSeed = normalizeHexInput(seedHex);
  if (!normalizedSeed) return;

  const fgKey = `state.${semanticName}.fg`;
  const bgKey = `state.${semanticName}.bg`;

  const lightBackground = lightPrimitives[bgKey] ?? "#FFFFFF";
  const darkBackground = darkPrimitives[bgKey] ?? "#151A24";

  lightPrimitives[fgKey] = ensureForegroundContrastOnBackgrounds(
    normalizedSeed,
    [lightBackground],
    AA_MIN_RATIO,
    "darker"
  );

  darkPrimitives[fgKey] = ensureForegroundContrastOnBackgrounds(
    normalizedSeed,
    [darkBackground],
    AA_MIN_RATIO,
    "lighter"
  );
}

/**
 * 关键边界：只接受合法十六进制输入；在生成阶段一次性写入 primitives/roles，
 * 避免运行时跨组件局部覆写破坏 token 一致性。
 */
export function generateSpecFromInputs(baseSpec, config) {
  const normalizedPrimary = normalizeHexInput(config.primaryHex);
  if (!normalizedPrimary) {
    throw new Error("主色格式错误，仅支持 6 位十六进制，例如 #FF5A5F");
  }

  const spec = deepClone(baseSpec);
  const lightTheme = getThemeMaps(spec, "light");
  const darkTheme = getThemeMaps(spec, "dark");
  const lightPrimitives = lightTheme.primitives;
  const darkPrimitives = darkTheme.primitives;
  const lightRoles = lightTheme.roles;
  const darkRoles = darkTheme.roles;

  if (
    Object.keys(lightPrimitives).length === 0 ||
    Object.keys(darkPrimitives).length === 0 ||
    Object.keys(lightRoles).length === 0 ||
    Object.keys(darkRoles).length === 0
  ) {
    throw new Error("token 结构不完整，缺少 themes.primitives 或 themes.roles");
  }

  const brand500 = normalizedPrimary;
  const brand300 = tint(brand500, 0.34);
  let brand600 = tint(brand500, 0.14);
  let brand700 = shade(brand500, 0.12);

  const onBrandText = pickBestTextColor(
    [brand500, brand600, brand700],
    ON_BRAND_TEXT_CANDIDATES,
    AA_MIN_RATIO
  );

  const buttonBgAdjustDirection = onBrandText === "#111318" ? "lighter" : "darker";
  brand600 = ensureBackgroundContrastWithText(brand600, onBrandText, AA_MIN_RATIO, buttonBgAdjustDirection);
  brand700 = ensureBackgroundContrastWithText(brand700, onBrandText, AA_MIN_RATIO, buttonBgAdjustDirection);

  const lightAccentBackgrounds = [
    lightPrimitives["neutral.surface.primary"] ?? "#FFFFFF",
    lightPrimitives["neutral.surface.secondary"] ?? "#F4F6F9",
    lightPrimitives["neutral.bg.canvas"] ?? "#F7F8FA",
    "#FFF1F2"
  ];
  const brand800 = ensureForegroundContrastOnBackgrounds(
    shade(brand500, 0.24),
    lightAccentBackgrounds,
    AA_MIN_RATIO,
    "darker"
  );

  [lightPrimitives, darkPrimitives].forEach((primitives) => {
    primitives["brand.primary.300"] = brand300;
    primitives["brand.primary.500"] = brand500;
    primitives["brand.primary.600"] = brand600;
    primitives["brand.primary.700"] = brand700;
    primitives["brand.primary.800"] = brand800;
    primitives["neutral.text.on-brand"] = onBrandText;
  });

  let lightSelectedBg = tint(brand500, 0.9);
  lightSelectedBg = ensureBackgroundContrastWithText(lightSelectedBg, brand800, AA_MIN_RATIO, "lighter");
  lightPrimitives["state.selected.bg"] = lightSelectedBg;
  lightPrimitives["state.selected.border"] = tint(brand500, 0.45);

  const darkAccentCandidates = {
    "brand.primary.300": brand300,
    "brand.primary.600": brand600,
    "brand.primary.500": brand500
  };
  const darkAccentBackgrounds = [
    darkPrimitives["neutral.surface.primary"] ?? "#151A24",
    darkPrimitives["neutral.surface.secondary"] ?? "#1C2431",
    darkPrimitives["neutral.bg.grouped"] ?? "#11151D"
  ];
  const darkAccentToken = chooseDarkAccentToken(darkAccentCandidates, darkAccentBackgrounds, AA_MIN_RATIO);
  const darkAccentColor = darkAccentCandidates[darkAccentToken];

  let darkSelectedBg = shade(brand500, 0.72);
  darkSelectedBg = ensureBackgroundContrastWithText(darkSelectedBg, darkAccentColor, AA_MIN_RATIO, "darker");
  darkPrimitives["state.selected.bg"] = darkSelectedBg;
  darkPrimitives["state.selected.border"] = tint(brand500, 0.2);

  const primaryRgb = parseHex(brand500);
  const primaryHue = primaryRgb ? rgbToHsl(primaryRgb).h : 0;
  if (isRedHue(primaryHue)) {
    lightPrimitives["state.error.fg"] = brand800;
    darkPrimitives["state.error.fg"] = ensureForegroundContrastOnBackgrounds(
      tint(brand500, 0.24),
      [darkPrimitives["state.error.bg"] ?? "#3A1A1D", darkPrimitives["neutral.surface.primary"] ?? "#151A24"],
      AA_MIN_RATIO,
      "lighter"
    );
  }

  lightRoles["action.secondary.fg.default"] = "brand.primary.800";
  lightRoles["action.selected.fg"] = "brand.primary.800";
  lightRoles["action.selected.icon"] = "brand.primary.800";
  lightRoles["nav.tab.fg.active"] = "brand.primary.800";
  lightRoles["nav.tab.icon.active"] = "brand.primary.800";

  darkRoles["action.secondary.fg.default"] = darkAccentToken;
  darkRoles["action.selected.fg"] = darkAccentToken;
  darkRoles["action.selected.icon"] = darkAccentToken;
  darkRoles["nav.tab.fg.active"] = darkAccentToken;
  darkRoles["nav.tab.icon.active"] = darkAccentToken;

  if (config.mode === "pro") {
    const seedMap = normalizeSeedMap(config.semanticSeeds);
    applySemanticSeedOverride(lightPrimitives, darkPrimitives, "success", seedMap.success);
    applySemanticSeedOverride(lightPrimitives, darkPrimitives, "warning", seedMap.warning);
    applySemanticSeedOverride(lightPrimitives, darkPrimitives, "error", seedMap.error);
    applySemanticSeedOverride(lightPrimitives, darkPrimitives, "info", seedMap.info);
  }

  const previewMap = spec.preview?.cssVarToRole ?? spec.preview?.cssVarToSemantic;
  if (previewMap) {
    previewMap["--pv-secondary-fg"] = "action.secondary.fg.default";
    previewMap["--pv-nav-active"] = "nav.tab.fg.active";
    previewMap["--pv-success-bg"] = "feedback.success.bg";
    previewMap["--pv-warning-bg"] = "feedback.warning.bg";
    previewMap["--pv-error-bg"] = "feedback.error.bg";
  }

  if (spec.layout?.cssVars) {
    spec.layout.cssVars["--app-accent"] = brand500;
  }

  spec.brand = spec.brand ?? {};
  spec.brand.primary = brand500;

  if (spec.policy?.brand) {
    spec.policy.brand.primary = brand500;
  }

  if (spec.usage?.primitives) {
    spec.usage.primitives["brand.primary.500"] = `品牌主色，当前 ${brand500}`;
  }

  if (Array.isArray(spec.rules)) {
    const normalizedSeeds = normalizeSeedMap(config.semanticSeeds);
    const seedParts = Object.entries(normalizedSeeds)
      .filter(([, value]) => value)
      .map(([key, value]) => `${key}=${value}`);

    const runtimeRules = [
      `当前主色由算法生成：${brand500}；模式：${config.mode === "pro" ? "专业" : "基础"}。`,
      config.mode === "pro"
        ? seedParts.length > 0
          ? `专业模式语义色覆盖：${seedParts.join("，")}`
          : "专业模式启用，语义色未填写时沿用系统默认。"
        : "基础模式仅根据主色生成，语义色沿用系统默认。"
    ];

    spec.rules = [
      ...runtimeRules,
      ...spec.rules.filter(
        (rule) =>
          !rule.startsWith("当前主色由算法生成：") &&
          !rule.startsWith("专业模式语义色覆盖：") &&
          !rule.startsWith("专业模式启用，语义色未填写时沿用系统默认。") &&
          !rule.startsWith("基础模式仅根据主色生成") &&
          !rule.includes("品牌主色固定为 #FF5A5F")
      )
    ];
  }

  return spec;
}

/**
 * 关键逻辑：统一支持 raw / semantic / literal 三种引用路径，并在解析阶段拦截循环引用。
 * 这样 token 规模扩大时不会出现“渲染正常但语义链已损坏”的静默错误。
 */
export function resolveToken(spec, themeName, semanticKey) {
  const themeMaps = getThemeMaps(spec, themeName);
  if (!spec.themes?.[themeName]) {
    return { semanticKey, rawToken: "(theme-missing)", color: "-" };
  }

  const raw = themeMaps.primitives;
  const semantic = themeMaps.roles;
  const visited = new Set();
  let cursor = semanticKey;

  for (let step = 0; step < 24; step += 1) {
    if (visited.has(cursor)) {
      return {
        semanticKey,
        rawToken: "(cycle)",
        color: normalizeColor(cursor)
      };
    }
    visited.add(cursor);

    if (hasOwn(raw, cursor)) {
      return {
        semanticKey,
        rawToken: cursor,
        color: normalizeColor(raw[cursor])
      };
    }

    if (isColorLiteral(cursor)) {
      return {
        semanticKey,
        rawToken: "(literal)",
        color: normalizeColor(cursor)
      };
    }

    if (!hasOwn(semantic, cursor)) {
      return {
        semanticKey,
        rawToken: "(unknown)",
        color: normalizeColor(cursor)
      };
    }

    cursor = semantic[cursor];
  }

  return {
    semanticKey,
    rawToken: "(too-deep)",
    color: normalizeColor(cursor)
  };
}

/**
 * 关键约束：只校验“显式声明”的 bg + text 配对，不做默认态文本回退。
 * 这样可以把可访问性责任前移到 token 设计层，避免隐式继承造成漏检。
 */
export function runAaAudit(spec) {
  let passCount = 0;
  let failCount = 0;
  let skippedCount = 0;

  getComponentSpecs(spec).forEach((component) => {
    const byThemeAndState = { light: {}, dark: {} };
    (component.rows ?? []).forEach((row) => {
      ["light", "dark"].forEach((themeName) => {
        byThemeAndState[themeName][row.state] = byThemeAndState[themeName][row.state] || {};
        byThemeAndState[themeName][row.state][row.slot] = row[themeName];
      });
    });

    ["light", "dark"].forEach((themeName) => {
      const stateMap = byThemeAndState[themeName];
      Object.values(stateMap).forEach((slots) => {
        const bgToken = slots.bg;
        const textToken = slots.text;
        if (!bgToken || !textToken) return;

        const bg = resolveToken(spec, themeName, bgToken).color;
        const fg = resolveToken(spec, themeName, textToken).color;
        const ratio = contrastRatioHex(bg, fg);

        if (ratio === null) {
          skippedCount += 1;
          return;
        }
        if (ratio >= AA_MIN_RATIO) {
          passCount += 1;
        } else {
          failCount += 1;
        }
      });
    });
  });

  return { passCount, failCount, skippedCount };
}

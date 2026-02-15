import {
  DEFAULT_PREVIEW_SIZE,
  FALLBACK_SEMANTIC_SEEDS,
  MODE_STORAGE_KEY,
  PREVIEW_SIZE_PRESETS,
  PREVIEW_SIZE_STORAGE_KEY,
  PRIMARY_STORAGE_KEY,
  SEED_STORAGE_KEY,
  TOKEN_JSON_PATH
} from "./constants.js";
import {
  buildDefaultSemanticSeeds,
  deepClone,
  generateSpecFromInputs,
  mergeSeedMapWithDefaults,
  normalizeHexInput,
  normalizeSeedMap
} from "./token-engine.js";
import { createRenderer } from "./renderer.js";
import { createPaletteController } from "./palette.js";
import { bindEvents } from "./events.js";

const elements = {
  appTitle: document.getElementById("appTitle"),
  appSubTitle: document.getElementById("appSubTitle"),
  aaBadge: document.getElementById("aaBadge"),
  previewModeBadge: document.getElementById("previewModeBadge"),
  primaryBadge: document.getElementById("primaryBadge"),
  generatorModeBadge: document.getElementById("generatorModeBadge"),
  themeToggle: document.getElementById("themeToggle"),
  modeToggleBtn: document.getElementById("modeToggleBtn"),
  previewTitle: document.getElementById("previewTitle"),
  previewSizePreset: document.getElementById("previewSizePreset"),
  previewWidthInput: document.getElementById("previewWidthInput"),
  previewHeightInput: document.getElementById("previewHeightInput"),
  applyPreviewSizeBtn: document.getElementById("applyPreviewSizeBtn"),
  phonePreview: document.getElementById("phonePreview"),
  rawTokenTableBody: document.getElementById("rawTokenTableBody"),
  semanticTokenTableBody: document.getElementById("semanticTokenTableBody"),
  componentMatrixBody: document.getElementById("componentMatrixBody"),
  rulesList: document.getElementById("rulesList"),
  errorMount: document.getElementById("errorMount"),
  primaryHexInput: document.getElementById("primaryHexInput"),
  applyPrimaryBtn: document.getElementById("applyPrimaryBtn"),
  openPaletteBtn: document.getElementById("openPaletteBtn"),
  generatorDesc: document.getElementById("generatorDesc"),
  proFieldWrap: document.getElementById("proFieldWrap"),
  successHexInput: document.getElementById("successHexInput"),
  warningHexInput: document.getElementById("warningHexInput"),
  errorHexInput: document.getElementById("errorHexInput"),
  infoHexInput: document.getElementById("infoHexInput"),
  paletteModal: document.getElementById("paletteModal"),
  paletteCurrentTarget: document.getElementById("paletteCurrentTarget"),
  paletteCloseBtn: document.getElementById("paletteCloseBtn"),
  paletteCancelBtn: document.getElementById("paletteCancelBtn"),
  paletteApplyBtn: document.getElementById("paletteApplyBtn"),
  paletteHexInput: document.getElementById("paletteHexInput"),
  paletteRgbRInput: document.getElementById("paletteRgbRInput"),
  paletteRgbGInput: document.getElementById("paletteRgbGInput"),
  paletteRgbBInput: document.getElementById("paletteRgbBInput"),
  paletteRgbRSlider: document.getElementById("paletteRgbRSlider"),
  paletteRgbGSlider: document.getElementById("paletteRgbGSlider"),
  paletteRgbBSlider: document.getElementById("paletteRgbBSlider"),
  paletteRgbRSliderValue: document.getElementById("paletteRgbRSliderValue"),
  paletteRgbGSliderValue: document.getElementById("paletteRgbGSliderValue"),
  paletteRgbBSliderValue: document.getElementById("paletteRgbBSliderValue"),
  paletteHslHInput: document.getElementById("paletteHslHInput"),
  paletteHslSInput: document.getElementById("paletteHslSInput"),
  paletteHslLInput: document.getElementById("paletteHslLInput"),
  paletteHsvHInput: document.getElementById("paletteHsvHInput"),
  paletteHsvSInput: document.getElementById("paletteHsvSInput"),
  paletteHsvVInput: document.getElementById("paletteHsvVInput"),
  namedSwatchGrid: document.getElementById("namedSwatchGrid"),
  figmaSvArea: document.getElementById("figmaSvArea"),
  figmaSvCursor: document.getElementById("figmaSvCursor"),
  figmaHueTrack: document.getElementById("figmaHueTrack"),
  figmaHueHandle: document.getElementById("figmaHueHandle"),
  chromaCurrentHex: document.getElementById("chromaCurrentHex"),
  chromaCurrentName: document.getElementById("chromaCurrentName"),
  chromaCurrentSwatch: document.getElementById("chromaCurrentSwatch"),
  paletteTip: document.getElementById("paletteTip")
};

const state = {
  baseSpec: null,
  currentSpec: null,
  previewTheme: "light",
  themeStorageKey: "design-preview-theme",
  previewSize: {
    width: DEFAULT_PREVIEW_SIZE.width,
    height: DEFAULT_PREVIEW_SIZE.height,
    presetId: PREVIEW_SIZE_PRESETS[0]?.id || "custom"
  },
  generatorMode: "basic",
  defaultSemanticSeeds: { ...FALLBACK_SEMANTIC_SEEDS },
  semanticSeeds: {
    success: null,
    warning: null,
    error: null,
    info: null
  },
  paletteTargetId: "primaryHexInput",
  figmaPicker: {
    h: 0,
    s: 1,
    v: 1
  },
  pickerDragTarget: null,
  paletteReturnFocusEl: null
};

const PREVIEW_SIZE_LIMITS = {
  minWidth: 280,
  maxWidth: 480,
  minHeight: 560,
  maxHeight: 980
};

const renderer = createRenderer({ elements, state });
const palette = createPaletteController({ elements, state, renderer });

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function readStoredTheme(storageKey) {
  try {
    const value = window.localStorage.getItem(storageKey);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function writeStoredTheme(storageKey, themeName) {
  try {
    window.localStorage.setItem(storageKey, themeName);
  } catch {
    // Safari 隐私模式可能无法写 localStorage，静默降级。
  }
}

function readStoredPrimary() {
  try {
    return normalizeHexInput(window.localStorage.getItem(PRIMARY_STORAGE_KEY));
  } catch {
    return null;
  }
}

function writeStoredPrimary(primaryHex) {
  try {
    window.localStorage.setItem(PRIMARY_STORAGE_KEY, primaryHex);
  } catch {
    // 同主题存储一样，异常时降级为内存态。
  }
}

function readStoredMode() {
  try {
    const value = window.localStorage.getItem(MODE_STORAGE_KEY);
    return value === "pro" ? "pro" : "basic";
  } catch {
    return "basic";
  }
}

function writeStoredMode(mode) {
  try {
    window.localStorage.setItem(MODE_STORAGE_KEY, mode === "pro" ? "pro" : "basic");
  } catch {
    // 同上，静默降级。
  }
}

function readStoredSeeds() {
  try {
    const raw = JSON.parse(window.localStorage.getItem(SEED_STORAGE_KEY) ?? "{}");
    return normalizeSeedMap(raw);
  } catch {
    return {
      success: null,
      warning: null,
      error: null,
      info: null
    };
  }
}

function writeStoredSeeds(seedMap) {
  try {
    window.localStorage.setItem(SEED_STORAGE_KEY, JSON.stringify(normalizeSeedMap(seedMap)));
  } catch {
    // 同上，静默降级。
  }
}

function clampPreviewDimension(value, min, max) {
  if (!Number.isFinite(value)) return null;
  return Math.min(Math.max(Math.round(value), min), max);
}

function normalizePreviewSize(rawSize) {
  const width = clampPreviewDimension(
    Number(rawSize?.width),
    PREVIEW_SIZE_LIMITS.minWidth,
    PREVIEW_SIZE_LIMITS.maxWidth
  );
  const height = clampPreviewDimension(
    Number(rawSize?.height),
    PREVIEW_SIZE_LIMITS.minHeight,
    PREVIEW_SIZE_LIMITS.maxHeight
  );

  if (width === null || height === null) return null;
  return { width, height };
}

function readStoredPreviewSize() {
  try {
    const raw = JSON.parse(window.localStorage.getItem(PREVIEW_SIZE_STORAGE_KEY) ?? "null");
    return normalizePreviewSize(raw);
  } catch {
    return null;
  }
}

function writeStoredPreviewSize(previewSize) {
  try {
    const normalized = normalizePreviewSize(previewSize);
    if (!normalized) return;
    window.localStorage.setItem(PREVIEW_SIZE_STORAGE_KEY, JSON.stringify(normalized));
  } catch {
    // 同上，静默降级。
  }
}

function findPreviewPresetById(presetId) {
  return PREVIEW_SIZE_PRESETS.find((preset) => preset.id === presetId) ?? null;
}

function matchPreviewPresetId(previewSize) {
  return (
    PREVIEW_SIZE_PRESETS.find(
      (preset) => preset.width === previewSize.width && preset.height === previewSize.height
    )?.id ?? "custom"
  );
}

function renderPreviewSizePresetOptions() {
  if (!elements.previewSizePreset) return;

  const options = PREVIEW_SIZE_PRESETS.map(
    (preset) => `<option value="${preset.id}">${preset.label}</option>`
  );
  options.push("<option value=\"custom\">自定义尺寸</option>");
  elements.previewSizePreset.innerHTML = options.join("");
}

/**
 * 关键边界：统一用 CSS 变量驱动设备尺寸，确保预览框、标题和存储状态始终一致。
 */
function applyPreviewSize(rawSize) {
  const normalized = normalizePreviewSize(rawSize);
  if (!normalized) return false;

  const presetId = matchPreviewPresetId(normalized);
  state.previewSize = { ...normalized, presetId };

  document.documentElement.style.setProperty("--preview-device-width", `${normalized.width}px`);
  document.documentElement.style.setProperty("--preview-device-height", `${normalized.height}px`);

  if (elements.previewTitle) {
    elements.previewTitle.textContent = `${normalized.width}×${normalized.height} 设备预览（左侧预览区）`;
  }
  if (elements.previewWidthInput) {
    elements.previewWidthInput.value = String(normalized.width);
  }
  if (elements.previewHeightInput) {
    elements.previewHeightInput.value = String(normalized.height);
  }
  if (elements.previewSizePreset) {
    elements.previewSizePreset.value = presetId;
  }

  writeStoredPreviewSize(normalized);
  if (state.currentSpec) renderer.renderMeta(state.currentSpec);
  return true;
}

function applyPreviewSizeFromPreset(presetId) {
  if (presetId === "custom") return true;
  const preset = findPreviewPresetById(presetId);
  if (!preset) return false;
  return applyPreviewSize(preset);
}

function applyPreviewSizeFromInputs() {
  if (!elements.previewWidthInput || !elements.previewHeightInput) return false;
  if (!elements.previewWidthInput.reportValidity() || !elements.previewHeightInput.reportValidity()) {
    return false;
  }
  return applyPreviewSize({
    width: elements.previewWidthInput.value,
    height: elements.previewHeightInput.value
  });
}

function normalizeOptionalSeed(rawValue, label) {
  const trimmed = String(rawValue ?? "").trim();
  if (!trimmed) return null;
  const normalized = normalizeHexInput(trimmed);
  if (!normalized) {
    throw new Error(`${label} 格式错误，请输入 6 位十六进制色值，例如 #34C759`);
  }
  return normalized;
}

function collectGeneratorConfig() {
  const primaryHex = normalizeHexInput(elements.primaryHexInput.value);
  if (!primaryHex) {
    throw new Error("主色格式无效，请输入 6 位十六进制色值，例如 #FF5A5F");
  }

  const mode = state.generatorMode;
  let semanticSeeds = mergeSeedMapWithDefaults(state.semanticSeeds, state.defaultSemanticSeeds);

  if (mode === "pro") {
    semanticSeeds = mergeSeedMapWithDefaults(
      {
        success: normalizeOptionalSeed(elements.successHexInput.value, "Success Seed"),
        warning: normalizeOptionalSeed(elements.warningHexInput.value, "Warning Seed"),
        error: normalizeOptionalSeed(elements.errorHexInput.value, "Error Seed"),
        info: normalizeOptionalSeed(elements.infoHexInput.value, "Info Seed")
      },
      state.defaultSemanticSeeds
    );
  }

  return { primaryHex, mode, semanticSeeds };
}

/**
 * 异常处理：输入非法时优先给出字段级错误，防止“按了应用但无反馈”的交互盲区。
 */
function applyGenerator(source) {
  try {
    const config = collectGeneratorConfig();
    const mergedSeeds = mergeSeedMapWithDefaults(config.semanticSeeds, state.defaultSemanticSeeds);

    state.semanticSeeds = mergedSeeds;
    state.currentSpec = generateSpecFromInputs(state.baseSpec, {
      ...config,
      semanticSeeds: mergedSeeds
    });

    renderer.renderAll(state.currentSpec);
    writeStoredPrimary(config.primaryHex);
    writeStoredMode(config.mode);
    writeStoredSeeds(state.semanticSeeds);

    renderer.setPaletteTip(`已应用并生成：主色 ${config.primaryHex}`, false);
    return true;
  } catch (error) {
    const message = error.message || String(error);
    renderer.setPaletteTip(`生成失败：${message}`, true);

    if (message.startsWith("主色格式")) {
      elements.primaryHexInput.setCustomValidity(message);
      elements.primaryHexInput.reportValidity();
      elements.primaryHexInput.setCustomValidity("");
    }

    if (source === "palette-input") {
      elements.paletteHexInput.setCustomValidity(message);
      elements.paletteHexInput.reportValidity();
      elements.paletteHexInput.setCustomValidity("");
    }

    return false;
  }
}

async function loadSpec() {
  if (window.__TOKEN_SPEC__) {
    return deepClone(window.__TOKEN_SPEC__);
  }

  const response = await fetch(TOKEN_JSON_PATH, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`token 文件加载失败：HTTP ${response.status}`);
  }
  return response.json();
}

async function init() {
  try {
    state.baseSpec = await loadSpec();
    state.themeStorageKey = state.baseSpec.preview?.storageKey || "design-preview-theme";
    state.previewTheme =
      readStoredTheme(state.themeStorageKey) || state.baseSpec.preview?.defaultTheme || getSystemTheme();

    state.generatorMode = readStoredMode();
    state.defaultSemanticSeeds = buildDefaultSemanticSeeds(state.baseSpec);
    state.semanticSeeds = mergeSeedMapWithDefaults(readStoredSeeds(), state.defaultSemanticSeeds);
    renderPreviewSizePresetOptions();

    const initialPreviewSize = readStoredPreviewSize() || DEFAULT_PREVIEW_SIZE;
    applyPreviewSize(initialPreviewSize);

    const initialPrimary = readStoredPrimary() || normalizeHexInput(state.baseSpec.brand?.primary) || "#FF5A5F";

    elements.primaryHexInput.value = initialPrimary;
    renderer.syncSeedControls(state.semanticSeeds);
    renderer.renderGeneratorMode();
    palette.renderNamedSwatches();

    const initialConfig = {
      primaryHex: initialPrimary,
      mode: state.generatorMode,
      semanticSeeds: state.semanticSeeds
    };

    state.currentSpec = generateSpecFromInputs(state.baseSpec, initialConfig);

    bindEvents({
      elements,
      state,
      renderer,
      palette,
      applyGenerator,
      applyPreviewSizeFromPreset,
      applyPreviewSizeFromInputs,
      normalizeHexInput,
      writeStoredTheme
    });

    renderer.renderAll(state.currentSpec);

    writeStoredPrimary(initialPrimary);
    writeStoredMode(state.generatorMode);
    writeStoredSeeds(state.semanticSeeds);
  } catch (error) {
    renderer.renderError(error);
  }
}

init();

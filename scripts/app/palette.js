import { COMMON_NAMED_SWATCHES, PALETTE_TARGET_LABEL } from "./constants.js";
import {
  clamp,
  escapeHtml,
  hasOwn,
  hslToHex,
  normalizeHexInput,
  normalizeHue,
  parseHex,
  readChannelInput,
  readHsvFromHex,
  rgbToHex,
  rgbToHsl,
  rgbToHsv,
  hsvToHex
} from "./token-engine.js";

export function createPaletteController({ elements, state, renderer }) {
  function getColorNameByHex(hex) {
    const hsv = readHsvFromHex(hex);
    if (!hsv) return "未知色";

    const hue = hsv.h;
    const saturation = hsv.s;
    const value = hsv.v;

    if (saturation < 0.08) {
      if (value > 0.9) return "近白";
      if (value < 0.12) return "近黑";
      return "中性灰";
    }

    if (hue < 16 || hue >= 344) return "暖红";
    if (hue < 40) return "橙色";
    if (hue < 66) return "金黄";
    if (hue < 95) return "黄绿";
    if (hue < 150) return "绿色";
    if (hue < 190) return "青色";
    if (hue < 228) return "蓝色";
    if (hue < 265) return "靛蓝";
    if (hue < 300) return "紫色";
    return "洋红";
  }

  function buildHexFromFigmaPicker() {
    return hsvToHex(state.figmaPicker.h, state.figmaPicker.s, state.figmaPicker.v);
  }

  function syncFigmaPickerFromHex(hex) {
    const normalized = normalizeHexInput(hex);
    if (!normalized) return;

    const hsv = readHsvFromHex(normalized);
    if (!hsv) return;

    state.figmaPicker.h = hsv.h;
    state.figmaPicker.s = hsv.s;
    state.figmaPicker.v = hsv.v;

    const hueColor = hsvToHex(hsv.h, 1, 1) ?? "#FF0000";
    elements.figmaSvArea.style.background = hueColor;
    elements.figmaSvCursor.style.left = `${hsv.s * 100}%`;
    elements.figmaSvCursor.style.top = `${(1 - hsv.v) * 100}%`;
    elements.figmaHueHandle.style.left = `${(hsv.h / 360) * 100}%`;

    elements.chromaCurrentHex.textContent = normalized;
    elements.chromaCurrentName.textContent = getColorNameByHex(normalized);
    elements.chromaCurrentSwatch.style.background = normalized;
  }

  function syncNamedSwatchActive(hex) {
    const normalized = normalizeHexInput(hex);
    if (!normalized || !elements.namedSwatchGrid) return;

    elements.namedSwatchGrid.querySelectorAll(".named-swatch-btn").forEach((button) => {
      const swatchHex = normalizeHexInput(button.dataset.color);
      button.classList.toggle("is-active", swatchHex === normalized);
    });
  }

  function syncRgbSlidersFromRgb(r, g, b) {
    [
      [elements.paletteRgbRSlider, elements.paletteRgbRSliderValue, r],
      [elements.paletteRgbGSlider, elements.paletteRgbGSliderValue, g],
      [elements.paletteRgbBSlider, elements.paletteRgbBSliderValue, b]
    ].forEach(([slider, output, value]) => {
      const normalized = String(Math.round(clamp(value, 0, 255)));
      slider.value = normalized;
      output.textContent = normalized;
    });
  }

  function syncPaletteFormatInputsFromHex(hex) {
    const normalized = normalizeHexInput(hex);
    if (!normalized) return;

    const rgb = parseHex(normalized);
    if (!rgb) return;

    const [r, g, b] = rgb;
    const hsl = rgbToHsl(rgb);
    const hsv = rgbToHsv(rgb);

    elements.paletteRgbRInput.value = String(Math.round(r));
    elements.paletteRgbGInput.value = String(Math.round(g));
    elements.paletteRgbBInput.value = String(Math.round(b));
    syncRgbSlidersFromRgb(r, g, b);

    elements.paletteHslHInput.value = String(Math.round(normalizeHue(hsl.h)));
    elements.paletteHslSInput.value = String(Math.round(clamp(hsl.s * 100, 0, 100)));
    elements.paletteHslLInput.value = String(Math.round(clamp(hsl.l * 100, 0, 100)));

    elements.paletteHsvHInput.value = String(Math.round(normalizeHue(hsv.h)));
    elements.paletteHsvSInput.value = String(Math.round(clamp(hsv.s * 100, 0, 100)));
    elements.paletteHsvVInput.value = String(Math.round(clamp(hsv.v * 100, 0, 100)));
  }

  function buildHexFromRgbInputs() {
    const r = readChannelInput(elements.paletteRgbRInput, 0, 255);
    const g = readChannelInput(elements.paletteRgbGInput, 0, 255);
    const b = readChannelInput(elements.paletteRgbBInput, 0, 255);
    if (r === null || g === null || b === null) return null;
    return rgbToHex([r, g, b]);
  }

  function buildHexFromRgbSliders() {
    const r = readChannelInput(elements.paletteRgbRSlider, 0, 255);
    const g = readChannelInput(elements.paletteRgbGSlider, 0, 255);
    const b = readChannelInput(elements.paletteRgbBSlider, 0, 255);
    if (r === null || g === null || b === null) return null;
    return rgbToHex([r, g, b]);
  }

  function buildHexFromHslInputs() {
    const h = readChannelInput(elements.paletteHslHInput, 0, 360);
    const s = readChannelInput(elements.paletteHslSInput, 0, 100);
    const l = readChannelInput(elements.paletteHslLInput, 0, 100);
    if (h === null || s === null || l === null) return null;
    return hslToHex(h, s / 100, l / 100);
  }

  function buildHexFromHsvInputs() {
    const h = readChannelInput(elements.paletteHsvHInput, 0, 360);
    const s = readChannelInput(elements.paletteHsvSInput, 0, 100);
    const v = readChannelInput(elements.paletteHsvVInput, 0, 100);
    if (h === null || s === null || v === null) return null;
    return hsvToHex(h, s / 100, v / 100);
  }

  function renderNamedSwatches() {
    if (!elements.namedSwatchGrid) return;

    elements.namedSwatchGrid.innerHTML = COMMON_NAMED_SWATCHES.map((item) => {
      const normalizedHex = normalizeHexInput(item.hex) || "#FF5A5F";
      return `
        <button type="button" class="named-swatch-btn" data-color="${normalizedHex}" aria-label="${escapeHtml(
          item.name
        )} ${normalizedHex}">
          <span class="named-swatch-dot" style="background:${normalizedHex}"></span>
          <span class="named-swatch-meta">
            <span class="named-swatch-name">${escapeHtml(item.name)}</span>
            <span class="named-swatch-hex">${normalizedHex}</span>
          </span>
        </button>
      `;
    }).join("");
  }

  function getPointerRatio(event, element) {
    const rect = element.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    const x = clamp((event.clientX - rect.left) / rect.width, 0, 1);
    const y = clamp((event.clientY - rect.top) / rect.height, 0, 1);
    return { x, y };
  }

  function applyPaletteSelection(hex, tipPrefix = "待应用颜色：") {
    const normalized = normalizeHexInput(hex);
    if (!normalized) return;

    elements.paletteHexInput.value = normalized;
    syncFigmaPickerFromHex(normalized);
    syncPaletteFormatInputsFromHex(normalized);
    syncNamedSwatchActive(normalized);
    renderer.setPaletteTip(`${tipPrefix}${normalized}`, false);
  }

  function applySvPointer(event) {
    const ratio = getPointerRatio(event, elements.figmaSvArea);
    if (!ratio) return;

    state.figmaPicker.s = ratio.x;
    state.figmaPicker.v = 1 - ratio.y;

    const hex = buildHexFromFigmaPicker();
    if (hex) applyPaletteSelection(hex);
  }

  function applyHuePointer(event) {
    const ratio = getPointerRatio(event, elements.figmaHueTrack);
    if (!ratio) return;

    state.figmaPicker.h = normalizeHue(ratio.x * 360);

    const hex = buildHexFromFigmaPicker();
    if (hex) applyPaletteSelection(hex);
  }

  /**
   * 交互边界：统一处理鼠标/触控拖拽，保证从 pointerdown 到 pointerup 的连续选色体验一致。
   */
  function startPaletteDrag(target, event) {
    state.pickerDragTarget = target;
    if (target === "sv") applySvPointer(event);
    if (target === "hue") applyHuePointer(event);
  }

  function onPaletteDragMove(event) {
    if (elements.paletteModal.hidden || !state.pickerDragTarget) return;
    if (state.pickerDragTarget === "sv") applySvPointer(event);
    if (state.pickerDragTarget === "hue") applyHuePointer(event);
  }

  function stopPaletteDrag() {
    state.pickerDragTarget = null;
  }

  function getPaletteTargetElement() {
    return document.getElementById(state.paletteTargetId) ?? elements.primaryHexInput;
  }

  function getFocusableInPalette() {
    if (!elements.paletteModal) return [];
    const selectors = [
      "button:not([disabled])",
      "input:not([disabled])",
      "select:not([disabled])",
      "textarea:not([disabled])",
      "[href]",
      "[tabindex]:not([tabindex='-1'])"
    ];
    return Array.from(elements.paletteModal.querySelectorAll(selectors.join(","))).filter(
      (node) => !node.hasAttribute("hidden")
    );
  }

  /**
   * 可访问性边界：弹窗开启后将焦点约束在弹窗内，避免 Tab 跳出造成键盘用户迷航。
   */
  function trapPaletteFocus(event) {
    if (elements.paletteModal.hidden || event.key !== "Tab") return;
    const focusables = getFocusableInPalette();
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
      return;
    }

    if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function openPaletteModal(targetId = "primaryHexInput") {
    state.paletteTargetId = hasOwn(PALETTE_TARGET_LABEL, targetId) ? targetId : "primaryHexInput";
    stopPaletteDrag();
    state.paletteReturnFocusEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const targetElement = getPaletteTargetElement();
    const current = normalizeHexInput(targetElement.value) || normalizeHexInput(state.currentSpec?.brand?.primary) || "#FF5A5F";

    elements.paletteCurrentTarget.textContent = `当前字段：${PALETTE_TARGET_LABEL[state.paletteTargetId]}`;
    applyPaletteSelection(current);

    elements.paletteModal.hidden = false;
    elements.paletteHexInput.focus();
    elements.paletteHexInput.select();
  }

  function closePaletteModal() {
    stopPaletteDrag();
    elements.paletteModal.hidden = true;
    if (state.paletteReturnFocusEl && document.contains(state.paletteReturnFocusEl)) {
      state.paletteReturnFocusEl.focus();
    }
    state.paletteReturnFocusEl = null;
  }

  return {
    openPaletteModal,
    closePaletteModal,
    applyPaletteSelection,
    getPaletteTargetElement,
    buildHexFromRgbInputs,
    buildHexFromRgbSliders,
    buildHexFromHslInputs,
    buildHexFromHsvInputs,
    renderNamedSwatches,
    startPaletteDrag,
    onPaletteDragMove,
    stopPaletteDrag,
    trapPaletteFocus
  };
}

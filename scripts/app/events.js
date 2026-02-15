export function bindEvents({
  elements,
  state,
  renderer,
  palette,
  applyGenerator,
  applyPreviewSizeFromPreset,
  applyPreviewSizeFromInputs,
  normalizeHexInput,
  writeStoredTheme
}) {
  elements.themeToggle.addEventListener("click", () => {
    state.previewTheme = state.previewTheme === "dark" ? "light" : "dark";
    renderer.applyPreviewTheme(state.currentSpec, state.previewTheme);
    writeStoredTheme(state.themeStorageKey, state.previewTheme);
  });

  elements.modeToggleBtn.addEventListener("click", () => {
    state.generatorMode = state.generatorMode === "pro" ? "basic" : "pro";
    renderer.renderGeneratorMode();
    applyGenerator("mode-toggle");
  });

  if (elements.previewSizePreset) {
    elements.previewSizePreset.addEventListener("change", (event) => {
      const selectedPreset = event.target.value;
      if (selectedPreset === "custom") {
        elements.previewWidthInput?.focus();
        elements.previewWidthInput?.select();
        return;
      }
      applyPreviewSizeFromPreset(selectedPreset);
    });
  }

  if (elements.applyPreviewSizeBtn) {
    elements.applyPreviewSizeBtn.addEventListener("click", () => {
      applyPreviewSizeFromInputs();
    });
  }

  [elements.previewWidthInput, elements.previewHeightInput].forEach((inputElement) => {
    if (!inputElement) return;
    inputElement.addEventListener("input", () => {
      if (elements.previewSizePreset) {
        elements.previewSizePreset.value = "custom";
      }
    });
    inputElement.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      event.preventDefault();
      applyPreviewSizeFromInputs();
    });
  });

  elements.applyPrimaryBtn.addEventListener("click", () => {
    applyGenerator("top-input");
  });

  elements.primaryHexInput.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    applyGenerator("top-input");
  });

  [
    elements.successHexInput,
    elements.warningHexInput,
    elements.errorHexInput,
    elements.infoHexInput
  ].forEach((inputElement) => {
    inputElement.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      event.preventDefault();
      applyGenerator("pro-input");
    });
  });

  elements.openPaletteBtn.addEventListener("click", () => {
    palette.openPaletteModal("primaryHexInput");
  });

  elements.proFieldWrap.addEventListener("click", (event) => {
    const button = event.target.closest(".open-palette-for");
    if (!button) return;
    palette.openPaletteModal(button.dataset.target);
  });

  elements.paletteCloseBtn.addEventListener("click", () => {
    palette.closePaletteModal();
  });

  elements.paletteCancelBtn.addEventListener("click", () => {
    palette.closePaletteModal();
  });

  elements.paletteApplyBtn.addEventListener("click", () => {
    const normalized = normalizeHexInput(elements.paletteHexInput.value);
    if (!normalized) {
      renderer.setPaletteTip("颜色格式错误，请输入 6 位十六进制。", true);
      elements.paletteHexInput.setCustomValidity("颜色格式错误");
      elements.paletteHexInput.reportValidity();
      elements.paletteHexInput.setCustomValidity("");
      return;
    }

    const targetElement = palette.getPaletteTargetElement();
    targetElement.value = normalized;

    const applied = applyGenerator("palette-input");
    if (applied) palette.closePaletteModal();
  });

  elements.paletteHexInput.addEventListener("input", (event) => {
    const normalized = normalizeHexInput(event.target.value);
    if (!normalized) return;
    palette.applyPaletteSelection(normalized);
  });

  elements.paletteHexInput.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    elements.paletteApplyBtn.click();
  });

  if (elements.namedSwatchGrid) {
    elements.namedSwatchGrid.addEventListener("click", (event) => {
      const button = event.target.closest(".named-swatch-btn");
      if (!button) return;
      const selectedHex = normalizeHexInput(button.dataset.color);
      if (!selectedHex) return;
      palette.applyPaletteSelection(selectedHex);
    });
  }

  [elements.paletteRgbRInput, elements.paletteRgbGInput, elements.paletteRgbBInput].forEach((inputElement) => {
    inputElement.addEventListener("input", () => {
      const hex = palette.buildHexFromRgbInputs();
      if (!hex) return;
      palette.applyPaletteSelection(hex);
    });
  });

  [elements.paletteRgbRSlider, elements.paletteRgbGSlider, elements.paletteRgbBSlider].forEach((sliderElement) => {
    sliderElement.addEventListener("input", () => {
      const hex = palette.buildHexFromRgbSliders();
      if (!hex) return;
      palette.applyPaletteSelection(hex);
    });
  });

  [elements.paletteHslHInput, elements.paletteHslSInput, elements.paletteHslLInput].forEach((inputElement) => {
    inputElement.addEventListener("input", () => {
      const hex = palette.buildHexFromHslInputs();
      if (!hex) return;
      palette.applyPaletteSelection(hex);
    });
  });

  [elements.paletteHsvHInput, elements.paletteHsvSInput, elements.paletteHsvVInput].forEach((inputElement) => {
    inputElement.addEventListener("input", () => {
      const hex = palette.buildHexFromHsvInputs();
      if (!hex) return;
      palette.applyPaletteSelection(hex);
    });
  });

  [
    elements.paletteRgbRInput,
    elements.paletteRgbGInput,
    elements.paletteRgbBInput,
    elements.paletteHslHInput,
    elements.paletteHslSInput,
    elements.paletteHslLInput,
    elements.paletteHsvHInput,
    elements.paletteHsvSInput,
    elements.paletteHsvVInput
  ].forEach((inputElement) => {
    inputElement.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      event.preventDefault();
      elements.paletteApplyBtn.click();
    });
  });

  /**
   * 并发输入边界：拖拽监听统一挂载到 document，避免鼠标移出轨道后丢失 pointerup，
   * 导致持续拖拽状态无法释放。
   */
  elements.figmaSvArea.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    palette.startPaletteDrag("sv", event);
  });

  elements.figmaHueTrack.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    palette.startPaletteDrag("hue", event);
  });

  document.addEventListener("pointermove", palette.onPaletteDragMove);
  document.addEventListener("pointerup", palette.stopPaletteDrag);
  document.addEventListener("pointercancel", palette.stopPaletteDrag);

  elements.paletteModal.addEventListener("click", (event) => {
    if (event.target === elements.paletteModal) {
      palette.closePaletteModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    palette.trapPaletteFocus(event);
    if (event.key === "Escape" && !elements.paletteModal.hidden) {
      palette.closePaletteModal();
    }
  });
}

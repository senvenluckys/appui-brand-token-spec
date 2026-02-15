import {
  buildOrderedUnionKeys,
  escapeHtml,
  getComponentSpecs,
  getPrimitiveUsageMap,
  getRoleUsageMap,
  getThemeMaps,
  hasOwn,
  isColorLiteral,
  mergeSeedMapWithDefaults,
  normalizeColor,
  normalizeHexInput,
  resolveToken,
  runAaAudit
} from "./token-engine.js";

export function createRenderer({ elements, state }) {
  function classifyPrimitiveToken(tokenKey) {
    if (tokenKey.startsWith("brand.")) return "品牌基色";
    if (tokenKey.startsWith("neutral.bg.")) return "中性背景";
    if (tokenKey.startsWith("neutral.surface.")) return "中性表面";
    if (tokenKey.startsWith("neutral.text.")) return "中性文本";
    if (tokenKey.startsWith("neutral.border.")) return "中性边框";
    if (tokenKey.startsWith("state.")) return "语义状态";
    if (tokenKey.startsWith("overlay.")) return "浮层遮罩";
    return "基础色值";
  }

  function classifyRoleToken(roleKey) {
    if (roleKey.startsWith("surface.")) return "容器表面语义";
    if (roleKey.startsWith("content.")) return "内容前景/边框语义";
    if (roleKey.startsWith("action.")) return "交互状态语义";
    if (roleKey.startsWith("input.")) return "输入控件语义";
    if (roleKey.startsWith("feedback.")) return "反馈语义";
    if (roleKey.startsWith("nav.")) return "导航语义";
    if (roleKey.startsWith("overlay.")) return "浮层语义";
    if (roleKey.startsWith("switch.")) return "开关语义";
    if (roleKey.startsWith("badge.")) return "徽标语义";
    if (roleKey.startsWith("tag.")) return "标签语义";
    return "通用语义";
  }

  function buildPrimitiveUsageDescription(tokenKey, manualUsage) {
    const descriptionParts = [];

    if (manualUsage) {
      descriptionParts.push(`定义：${manualUsage}`);
    } else {
      descriptionParts.push("定义：按 token 命名语义使用");
    }

    descriptionParts.push(`用途分类：${classifyPrimitiveToken(tokenKey)}`);

    return descriptionParts.join("；");
  }

  function buildRoleUsageDescription(roleKey, manualUsage) {
    const descriptionParts = [];

    if (manualUsage) {
      descriptionParts.push(`定义：${manualUsage}`);
    } else {
      descriptionParts.push("定义：按 role 命名语义使用");
    }

    descriptionParts.push(`用途分类：${classifyRoleToken(roleKey)}`);

    return descriptionParts.join("；");
  }

  function renderTokenChip(color, label) {
    const swatchStyle = isColorLiteral(color) ? `background:${escapeHtml(color)}` : "";
    return `
      <span class="token-chip">
        <span class="swatch" style="${swatchStyle}"></span>
        <span>${escapeHtml(label)}</span>
      </span>
    `;
  }

  function applyLayoutCssVars(spec) {
    const layoutVars = spec.layout?.cssVars ?? {};
    Object.entries(layoutVars).forEach(([varName, value]) => {
      document.documentElement.style.setProperty(varName, value);
    });
  }

  function renderRawTokenTable(spec) {
    const lightRaw = getThemeMaps(spec, "light").primitives;
    const darkRaw = getThemeMaps(spec, "dark").primitives;
    const tokenKeys = buildOrderedUnionKeys(lightRaw, darkRaw);
    const usageMap = getPrimitiveUsageMap(spec);

    elements.rawTokenTableBody.innerHTML = tokenKeys
      .map((tokenKey) => {
        const lightValue = hasOwn(lightRaw, tokenKey) ? normalizeColor(lightRaw[tokenKey]) : "(missing)";
        const darkValue = hasOwn(darkRaw, tokenKey) ? normalizeColor(darkRaw[tokenKey]) : "(missing)";
        const usage = buildPrimitiveUsageDescription(tokenKey, usageMap[tokenKey]);
        return `
          <tr>
            <td><span class="semantic-key">${escapeHtml(tokenKey)}</span></td>
            <td>${renderTokenChip(lightValue, lightValue)}</td>
            <td>${renderTokenChip(darkValue, darkValue)}</td>
            <td>${escapeHtml(usage)}</td>
          </tr>
        `;
      })
      .join("");
  }

  function renderSemanticTokenTable(spec) {
    const lightRoles = getThemeMaps(spec, "light").roles;
    const darkRoles = getThemeMaps(spec, "dark").roles;
    const semanticKeys = buildOrderedUnionKeys(lightRoles, darkRoles);
    const usageMap = getRoleUsageMap(spec);

    elements.semanticTokenTableBody.innerHTML = semanticKeys
      .map((semanticKey) => {
        const lightResolved = resolveToken(spec, "light", semanticKey);
        const darkResolved = resolveToken(spec, "dark", semanticKey);
        const lightLabel = `${semanticKey} -> ${lightResolved.rawToken} -> ${lightResolved.color}`;
        const darkLabel = `${semanticKey} -> ${darkResolved.rawToken} -> ${darkResolved.color}`;
        const usage = buildRoleUsageDescription(semanticKey, usageMap[semanticKey]);
        return `
          <tr>
            <td><span class="semantic-key">${escapeHtml(semanticKey)}</span></td>
            <td>${renderTokenChip(lightResolved.color, lightLabel)}</td>
            <td>${renderTokenChip(darkResolved.color, darkLabel)}</td>
            <td>${escapeHtml(usage)}</td>
          </tr>
        `;
      })
      .join("");
  }

  function renderResolvedCell(spec, themeName, semanticKey) {
    const resolved = resolveToken(spec, themeName, semanticKey);
    const desc = `${semanticKey} -> ${resolved.rawToken} -> ${resolved.color}`;
    return `
      <span class="token-chip">
        <span class="swatch" style="background:${escapeHtml(resolved.color)}"></span>
        <span class="semantic-key">${escapeHtml(semanticKey)}</span>
        <span class="resolved-meta">${escapeHtml(desc)}</span>
      </span>
    `;
  }

  /**
   * 性能点：组件矩阵行数较多，统一使用字符串拼接后一次性写入 DOM，减少频繁重排。
   */
  function renderComponentMatrix(spec) {
    const rows = [];
    getComponentSpecs(spec).forEach((component) => {
      (component.rows ?? []).forEach((row, index) => {
        const cells = [];
        if (index === 0) {
          cells.push(
            `<td class="component-cell" rowspan="${component.rows.length}">${escapeHtml(component.name)}</td>`
          );
        }
        cells.push(`<td class="state-cell">${escapeHtml(row.state)}</td>`);
        cells.push(`<td class="slot-cell">${escapeHtml(row.slot)}</td>`);
        cells.push(`<td>${renderResolvedCell(spec, "light", row.light)}</td>`);
        cells.push(`<td>${renderResolvedCell(spec, "dark", row.dark)}</td>`);
        rows.push(`<tr>${cells.join("")}</tr>`);
      });
    });

    elements.componentMatrixBody.innerHTML = rows.join("");
  }

  function renderRules(spec) {
    elements.rulesList.innerHTML = (spec.rules ?? [])
      .map((rule) => `<li>${escapeHtml(rule)}</li>`)
      .join("");
  }

  function applyPreviewTheme(spec, themeName) {
    const mapping = spec.preview?.cssVarToRole ?? spec.preview?.cssVarToSemantic ?? {};
    Object.entries(mapping).forEach(([cssVarName, semanticKey]) => {
      const resolved = resolveToken(spec, themeName, semanticKey);
      elements.phonePreview.style.setProperty(cssVarName, resolved.color);
    });

    elements.phonePreview.dataset.theme = themeName;
    elements.previewModeBadge.textContent = `预览：${themeName === "dark" ? "Dark" : "Light"}`;
    elements.themeToggle.textContent = themeName === "dark" ? "切换预览到 Light" : "切换预览到 Dark";
  }

  function renderAaBadge(summary) {
    if (summary.failCount > 0) {
      elements.aaBadge.textContent = `AA 校验：失败 ${summary.failCount} 项`;
      return;
    }
    elements.aaBadge.textContent = `AA 校验：通过 ${summary.passCount} 项（跳过 ${summary.skippedCount} 项）`;
  }

  function renderMeta(spec) {
    const version = spec.meta?.version || "2.x";
    const modeLabel = state.generatorMode === "pro" ? "专业" : "基础";
    const width = state.previewSize?.width ?? 393;
    const height = state.previewSize?.height ?? 852;
    elements.appTitle.textContent = `Brand Token Spec v${version} · ${width}×${height}`;
    elements.appSubTitle.textContent = `仅顶部固定；支持主色输入与弹出调色板，当前为${modeLabel}模式实时生成。`;
  }

  function renderGeneratorMode() {
    const isPro = state.generatorMode === "pro";
    elements.generatorModeBadge.textContent = `生成：${isPro ? "专业" : "基础"}`;
    elements.modeToggleBtn.textContent = isPro ? "切到基础" : "切到专业";
    elements.proFieldWrap.classList.toggle("is-disabled", !isPro);

    [
      elements.successHexInput,
      elements.warningHexInput,
      elements.errorHexInput,
      elements.infoHexInput,
      ...elements.proFieldWrap.querySelectorAll(".open-palette-for")
    ].forEach((control) => {
      control.disabled = !isPro;
    });

    elements.generatorDesc.textContent = isPro
      ? "专业模式：主色 + 语义色共同生效；字段已预填默认值，可按需覆盖。"
      : "基础模式：仅主色生效；语义色展示默认值，切到专业后才会参与生成。";
  }

  function syncPrimaryControl(primaryHex) {
    const normalized = normalizeHexInput(primaryHex);
    if (!normalized) return;
    elements.primaryBadge.textContent = `主色：${normalized}`;
    elements.primaryHexInput.value = normalized;
  }

  function syncSeedControls(seedMap) {
    const merged = mergeSeedMapWithDefaults(seedMap, state.defaultSemanticSeeds);
    elements.successHexInput.value = merged.success;
    elements.warningHexInput.value = merged.warning;
    elements.errorHexInput.value = merged.error;
    elements.infoHexInput.value = merged.info;
  }

  function setPaletteTip(message, isError = false) {
    elements.paletteTip.textContent = message;
    elements.paletteTip.classList.toggle("is-error", isError);
  }

  function renderAll(spec) {
    applyLayoutCssVars(spec);
    renderMeta(spec);
    renderGeneratorMode();
    renderRawTokenTable(spec);
    renderSemanticTokenTable(spec);
    renderComponentMatrix(spec);
    renderRules(spec);
    renderAaBadge(runAaAudit(spec));
    applyPreviewTheme(spec, state.previewTheme);
    syncPrimaryControl(spec.brand?.primary ?? "#FF5A5F");
    syncSeedControls(state.semanticSeeds);
  }

  function renderError(error) {
    elements.errorMount.innerHTML = `
      <div class="error-panel">
        <strong>加载失败</strong>
        <p>${escapeHtml(error.message || String(error))}</p>
        <p>请检查 token 文件或内嵌数据是否存在：<code>tokens/brand-aa-token-system.json</code></p>
      </div>
    `;
  }

  return {
    applyPreviewTheme,
    renderMeta,
    renderGeneratorMode,
    syncPrimaryControl,
    syncSeedControls,
    setPaletteTip,
    renderAll,
    renderError
  };
}

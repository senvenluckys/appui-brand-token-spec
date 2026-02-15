#!/usr/bin/env node

import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  contrastRatioHex,
  getComponentSpecs,
  getThemeMaps,
  resolveToken
} from "./app/token-engine.js";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_TOKEN_FILE = path.join(SCRIPT_DIR, "../tokens/brand-aa-token-system.json");
const TOKEN_FILE = process.argv[2] ? path.resolve(process.cwd(), process.argv[2]) : DEFAULT_TOKEN_FILE;

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isValidColorLiteral(value) {
  if (typeof value !== "string") return false;
  const trimmed = value.trim();
  return (
    /^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/.test(trimmed) ||
    /^rgba?\(.+\)$/.test(trimmed) ||
    /^hsla?\(.+\)$/.test(trimmed)
  );
}

function formatRatio(ratio) {
  return Number.isFinite(ratio) ? ratio.toFixed(2) : "N/A";
}

/**
 * 关键逻辑：通过显式 DFS 追踪 roles 引用路径，提前发现循环依赖和未知节点。
 * 这样在 UI 渲染之前就能阻断“链路断裂但界面看似正常”的隐性风险。
 */
function validateRoleReferences(spec, themeName) {
  const errors = [];
  const { primitives, roles } = getThemeMaps(spec, themeName);
  const roleKeys = Object.keys(roles);

  roleKeys.forEach((roleKey) => {
    const resolved = resolveToken(spec, themeName, roleKey);
    if (resolved.rawToken === "(unknown)") {
      errors.push(`[${themeName}] role "${roleKey}" 引用了未知 token：${resolved.color}`);
      return;
    }
    if (resolved.rawToken === "(cycle)") {
      errors.push(`[${themeName}] role "${roleKey}" 存在循环引用`);
      return;
    }
    if (resolved.rawToken === "(too-deep)") {
      errors.push(`[${themeName}] role "${roleKey}" 引用链过深（疑似配置错误）`);
      return;
    }
    if (resolved.rawToken === "(theme-missing)") {
      errors.push(`[${themeName}] role "${roleKey}" 所属主题缺失`);
      return;
    }

    if (!isValidColorLiteral(resolved.color)) {
      errors.push(`[${themeName}] role "${roleKey}" 最终未解析为合法颜色：${resolved.color}`);
    }
  });

  Object.entries(primitives).forEach(([tokenKey, tokenValue]) => {
    if (!isValidColorLiteral(tokenValue)) {
      errors.push(`[${themeName}] primitive "${tokenKey}" 不是合法颜色字面量：${tokenValue}`);
    }
  });

  return errors;
}

/**
 * 边界处理：AA 校验只针对“同组件同状态下同时声明了 bg+text 的槽位”。
 * 该策略与运行时保持一致，避免把继承/兜底颜色误判为已通过。
 */
function runDetailedAaAudit(spec, minRatio) {
  const failures = [];
  let passCount = 0;
  let skippedCount = 0;

  getComponentSpecs(spec).forEach((component) => {
    const rows = Array.isArray(component?.rows) ? component.rows : [];
    const byThemeAndState = { light: {}, dark: {} };

    rows.forEach((row) => {
      ["light", "dark"].forEach((themeName) => {
        const stateName = String(row?.state ?? "");
        if (!stateName) return;
        byThemeAndState[themeName][stateName] = byThemeAndState[themeName][stateName] || {};
        byThemeAndState[themeName][stateName][row.slot] = row?.[themeName];
      });
    });

    ["light", "dark"].forEach((themeName) => {
      Object.entries(byThemeAndState[themeName]).forEach(([stateName, slots]) => {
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
        if (ratio >= minRatio) {
          passCount += 1;
          return;
        }

        failures.push({
          theme: themeName,
          component: component?.name ?? "(unnamed)",
          state: stateName,
          bgToken,
          textToken,
          bg,
          fg,
          ratio
        });
      });
    });
  });

  return {
    passCount,
    skippedCount,
    failCount: failures.length,
    failures
  };
}

function validateStructure(spec) {
  const errors = [];

  if (!isObject(spec)) {
    return ["根节点必须是对象"];
  }
  if (!isObject(spec.meta)) {
    errors.push("缺少 meta 对象");
  }
  if (!isObject(spec.brand) || typeof spec.brand.primary !== "string") {
    errors.push("缺少 brand.primary");
  }
  if (!isObject(spec.themes) || !isObject(spec.themes.light) || !isObject(spec.themes.dark)) {
    errors.push("themes 必须同时包含 light 与 dark");
  }

  ["light", "dark"].forEach((themeName) => {
    const theme = spec.themes?.[themeName];
    if (!isObject(theme?.primitives)) {
      errors.push(`${themeName}.primitives 必须是对象`);
    }
    if (!isObject(theme?.roles)) {
      errors.push(`${themeName}.roles 必须是对象`);
    }
  });

  if (!Array.isArray(spec.componentMatrix)) {
    errors.push("componentMatrix 必须是数组");
  } else {
    spec.componentMatrix.forEach((component, componentIndex) => {
      if (!Array.isArray(component?.rows)) {
        errors.push(`componentMatrix[${componentIndex}] 缺少 rows 数组`);
        return;
      }
      component.rows.forEach((row, rowIndex) => {
        if (!row?.state || !row?.slot || !row?.light || !row?.dark) {
          errors.push(
            `componentMatrix[${componentIndex}].rows[${rowIndex}] 必须包含 state/slot/light/dark`
          );
        }
      });
    });
  }

  if (!isObject(spec.preview?.cssVarToRole)) {
    errors.push("preview.cssVarToRole 必须是对象");
  }

  return errors;
}

function validatePreviewMappings(spec) {
  const errors = [];
  const mapping = spec.preview?.cssVarToRole ?? {};
  Object.entries(mapping).forEach(([cssVarName, roleToken]) => {
    ["light", "dark"].forEach((themeName) => {
      const resolved = resolveToken(spec, themeName, roleToken);
      if (
        resolved.rawToken === "(unknown)" ||
        resolved.rawToken === "(cycle)" ||
        resolved.rawToken === "(too-deep)" ||
        resolved.rawToken === "(theme-missing)"
      ) {
        errors.push(
          `preview 映射错误：${cssVarName} -> ${roleToken} 在 ${themeName} 无法解析（${resolved.rawToken}）`
        );
      }
    });
  });
  return errors;
}

async function main() {
  const content = await readFile(TOKEN_FILE, "utf8");
  const spec = JSON.parse(content);
  const minRatio = Number(spec.policy?.accessibility?.normalTextMinContrast ?? 4.5);

  const structuralErrors = validateStructure(spec);
  const refErrors = ["light", "dark"].flatMap((themeName) => validateRoleReferences(spec, themeName));
  const previewErrors = validatePreviewMappings(spec);
  const aaSummary = runDetailedAaAudit(spec, minRatio);

  const allErrors = [...structuralErrors, ...refErrors, ...previewErrors];
  const hasError = allErrors.length > 0 || aaSummary.failCount > 0;

  console.log(`\n[Token Validate] ${TOKEN_FILE}`);
  console.log(`- 结构/引用错误: ${allErrors.length}`);
  console.log(
    `- AA 结果: pass=${aaSummary.passCount}, fail=${aaSummary.failCount}, skipped=${aaSummary.skippedCount}, threshold=${formatRatio(minRatio)}`
  );

  if (allErrors.length > 0) {
    console.log("\n[结构与引用问题]");
    allErrors.forEach((message) => console.log(`- ${message}`));
  }

  if (aaSummary.failCount > 0) {
    console.log("\n[AA 未通过明细]");
    aaSummary.failures.slice(0, 20).forEach((failure) => {
      console.log(
        `- [${failure.theme}] ${failure.component}/${failure.state}: bg=${failure.bgToken}(${failure.bg}) text=${failure.textToken}(${failure.fg}) ratio=${formatRatio(failure.ratio)}`
      );
    });
    if (aaSummary.failures.length > 20) {
      console.log(`- ... 其余 ${aaSummary.failures.length - 20} 条已省略`);
    }
  }

  if (hasError) {
    console.error("\n校验失败：请先修复以上问题再提交。");
    process.exit(1);
  }

  console.log("\n校验通过：结构、引用与 AA 均符合要求。");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

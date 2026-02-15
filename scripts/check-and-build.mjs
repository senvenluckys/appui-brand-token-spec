#!/usr/bin/env node

import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const DESIGN_ROOT = path.resolve(SCRIPT_DIR, "..");

/**
 * 关键逻辑：按固定顺序串行执行，任何一步失败立即终止。
 * 这样可以避免“校验失败但产物被覆盖”的提交风险，确保输出产物始终来自可通过校验的 token。
 */
const STEPS = [
  {
    name: "Token 校验",
    command: process.execPath,
    args: [path.join(SCRIPT_DIR, "validate-token.mjs")]
  },
  {
    name: "生成 embedded token",
    command: process.execPath,
    args: [path.join(SCRIPT_DIR, "build-embedded-token.mjs")]
  },
  {
    name: "生成 runtime bundle",
    command: process.execPath,
    args: [path.join(SCRIPT_DIR, "build-runtime-bundle.mjs")]
  }
];

function runStep(step, index, total) {
  return new Promise((resolve, reject) => {
    console.log(`\n[${index + 1}/${total}] ${step.name}`);

    const child = spawn(step.command, step.args, {
      cwd: DESIGN_ROOT,
      stdio: "inherit"
    });

    child.on("error", (error) => {
      reject(new Error(`${step.name} 启动失败：${error.message}`));
    });

    child.on("exit", (code, signal) => {
      if (signal) {
        reject(new Error(`${step.name} 被信号中断：${signal}`));
        return;
      }
      if (code !== 0) {
        reject(new Error(`${step.name} 执行失败，退出码：${code}`));
        return;
      }
      resolve();
    });
  });
}

async function main() {
  for (let i = 0; i < STEPS.length; i += 1) {
    await runStep(STEPS[i], i, STEPS.length);
  }
  console.log("\ncheck-and-build 完成：已校验并同步所有产物。");
}

main().catch((error) => {
  console.error(`\ncheck-and-build 失败：${error.message}`);
  process.exit(1);
});

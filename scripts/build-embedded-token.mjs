import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.resolve(__dirname, "../tokens/brand-aa-token-system.json");
const outputPath = path.resolve(__dirname, "../tokens/brand-aa-token-system.embedded.js");

const spec = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
const output = `// Auto-generated from brand-aa-token-system.json\nwindow.__TOKEN_SPEC__ = ${JSON.stringify(spec, null, 2)};\n`;

fs.writeFileSync(outputPath, output);
console.log(`已生成: ${outputPath}`);

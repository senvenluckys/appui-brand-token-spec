export const TOKEN_JSON_PATH = "./tokens/brand-aa-token-system.json";
export const PRIMARY_STORAGE_KEY = "design-brand-aa-primary";
export const MODE_STORAGE_KEY = "design-brand-aa-mode";
export const SEED_STORAGE_KEY = "design-brand-aa-seeds";
export const PREVIEW_SIZE_STORAGE_KEY = "design-preview-size";
export const AA_MIN_RATIO = 4.5;
export const ON_BRAND_TEXT_CANDIDATES = ["#111318", "#FFFFFF"];
export const SEMANTIC_SEED_KEYS = ["success", "warning", "error", "info"];

export const DEFAULT_PREVIEW_SIZE = {
  width: 393,
  height: 852
};

export const PREVIEW_SIZE_PRESETS = [
  { id: "iphone-14-pro", label: "iPhone 14 Pro · 393×852", width: 393, height: 852 },
  { id: "iphone-14-plus", label: "iPhone 14 Plus · 428×926", width: 428, height: 926 },
  { id: "iphone-13-mini", label: "iPhone 13 mini · 375×812", width: 375, height: 812 },
  { id: "iphone-se", label: "iPhone SE · 375×667", width: 375, height: 667 },
  { id: "pixel-7", label: "Pixel 7 · 412×915", width: 412, height: 915 },
  { id: "android-base", label: "Android Base · 360×800", width: 360, height: 800 }
];

/**
 * 边界策略：语义色在基础模式下不可为空，这组默认值用于兜底与恢复。
 */
export const FALLBACK_SEMANTIC_SEEDS = {
  success: "#1F7A37",
  warning: "#8A4D00",
  error: "#C8394F",
  info: "#005BBB"
};

export const COMMON_NAMED_SWATCHES = [
  { name: "品牌红", hex: "#FF5A5F" },
  { name: "珊瑚橙", hex: "#FF7A45" },
  { name: "暮光橙", hex: "#FF8E3C" },
  { name: "琥珀黄", hex: "#F5A623" },
  { name: "柠檬黄", hex: "#FFD60A" },
  { name: "香槟金", hex: "#E7C97F" },
  { name: "青草绿", hex: "#34C759" },
  { name: "祖母绿", hex: "#00A86B" },
  { name: "橄榄绿", hex: "#6B8E23" },
  { name: "薄荷青", hex: "#2DD4BF" },
  { name: "青瓷色", hex: "#00BFA5" },
  { name: "湖水蓝", hex: "#00A0DC" },
  { name: "经典蓝", hex: "#2979FF" },
  { name: "天空蓝", hex: "#4DA3FF" },
  { name: "钴蓝", hex: "#0047AB" },
  { name: "孔雀蓝", hex: "#0088A9" },
  { name: "海军蓝", hex: "#1E3A8A" },
  { name: "靛紫", hex: "#5B5BD6" },
  { name: "薰衣草", hex: "#8F7CFF" },
  { name: "紫罗兰", hex: "#7C3AED" },
  { name: "洋红", hex: "#D946EF" },
  { name: "玫瑰粉", hex: "#FF4F8B" },
  { name: "莓果紫", hex: "#A445ED" },
  { name: "樱花粉", hex: "#F472B6" },
  { name: "朱砂红", hex: "#E63946" },
  { name: "栗棕", hex: "#8B5E3C" },
  { name: "焦糖棕", hex: "#B46A3C" },
  { name: "暖灰", hex: "#8D8D92" },
  { name: "石板灰", hex: "#64748B" },
  { name: "冷灰", hex: "#94A3B8" },
  { name: "深墨", hex: "#1F2937" },
  { name: "夜空黑", hex: "#0F172A" },
  { name: "银灰", hex: "#CBD5E1" },
  { name: "象牙白", hex: "#F8F4E8" },
  { name: "中性白", hex: "#F8FAFC" },
  { name: "雾白", hex: "#EEF2F7" }
];

export const PALETTE_TARGET_LABEL = {
  primaryHexInput: "主色",
  successHexInput: "Success Seed",
  warningHexInput: "Warning Seed",
  errorHexInput: "Error Seed",
  infoHexInput: "Info Seed"
};

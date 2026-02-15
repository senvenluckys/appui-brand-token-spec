// Auto-generated from brand-aa-token-system.json
window.__TOKEN_SPEC__ = {
  "meta": {
    "name": "Brand AA Token System Demo",
    "version": "2.1.0",
    "description": "品牌色驱动的 AA 可访问颜色系统（明亮化亮色主题），采用 primitives / roles / componentMatrix 三层模型"
  },
  "brand": {
    "primary": "#FF5A5F"
  },
  "policy": {
    "accessibility": {
      "standard": "WCAG 2.1 AA",
      "normalTextMinContrast": 4.5,
      "largeTextMinContrast": 3,
      "note": "颜色通过 token 约束，不通过组件内临时覆写规避"
    },
    "brand": {
      "primaryLocked": true,
      "primary": "#FF5A5F",
      "rule": "品牌主色固定，不允许为了对比度直接替换主色，仅允许调整前景与语义映射"
    }
  },
  "governance": {
    "owner": "Design System Team",
    "lifecycle": {
      "status": "active",
      "changeControl": "token 变更必须附带 AA 校验结果与设计评审记录"
    },
    "validation": {
      "required": true,
      "script": "node ./scripts/validate-token.mjs",
      "ciBlocking": true
    },
    "pipeline": {
      "checkAndBuild": "node ./scripts/check-and-build.mjs"
    },
    "release": {
      "buildEmbeddedCommand": "node ./scripts/build-embedded-token.mjs",
      "artifact": "tokens/brand-aa-token-system.embedded.js"
    }
  },
  "layout": {
    "cssVars": {
      "--app-page-bg": "linear-gradient(135deg, #FFF9FA 0%, #F4F8FF 100%)",
      "--app-page-text": "#1A2435",
      "--app-page-muted": "#5E6C82",
      "--app-page-border": "#E2E8F2",
      "--app-panel-bg": "#FFFFFF",
      "--app-table-head-bg": "#F8FAFD",
      "--app-table-head-text": "#3C4A60",
      "--app-table-cell-border": "#EBEFF6",
      "--app-component-cell-bg": "#FAFCFF",
      "--app-component-cell-text": "#18243A",
      "--app-state-cell-text": "#42546F",
      "--app-slot-cell-text": "#5D6E88",
      "--app-device-shell": "#0F1116",
      "--app-shadow-lg": "0 24px 52px rgba(13, 16, 24, 0.26)",
      "--app-accent": "#FF5A5F"
    }
  },
  "themes": {
    "light": {
      "primitives": {
        "brand.primary.300": "#FF9EA1",
        "brand.primary.500": "#FF5A5F",
        "brand.primary.600": "#FF7478",
        "brand.primary.700": "#E14B50",
        "brand.primary.800": "#C8394F",
        "neutral.bg.canvas": "#F7F8FA",
        "neutral.bg.grouped": "#F1F3F6",
        "neutral.surface.primary": "#FFFFFF",
        "neutral.surface.secondary": "#F4F6F9",
        "neutral.text.primary": "#111318",
        "neutral.text.secondary": "#5C6573",
        "neutral.text.tertiary": "#6D778A",
        "neutral.text.inverse": "#FFFFFF",
        "neutral.text.on-brand": "#111318",
        "neutral.border.subtle": "#E6EAF0",
        "neutral.border.strong": "#C8D0DC",
        "state.disabled.bg": "#EEF1F5",
        "state.disabled.fg": "#626E86",
        "state.disabled.border": "#D8DEE9",
        "state.selected.bg": "#FFF1F2",
        "state.selected.border": "#FF9EA1",
        "state.success.fg": "#1F7A37",
        "state.success.bg": "#EAF7EE",
        "state.warning.fg": "#8A4D00",
        "state.warning.bg": "#FFF4E5",
        "state.error.fg": "#C8394F",
        "state.error.bg": "#FFF1F2",
        "state.info.fg": "#005BBB",
        "state.info.bg": "#EAF3FF",
        "overlay.backdrop": "rgba(11,19,24,0.38)"
      },
      "roles": {
        "surface.canvas": "neutral.bg.canvas",
        "surface.grouped": "neutral.bg.grouped",
        "surface.card": "neutral.surface.primary",
        "surface.input": "neutral.surface.secondary",
        "surface.pressed": "neutral.bg.grouped",
        "content.fg.primary": "neutral.text.primary",
        "content.fg.secondary": "neutral.text.secondary",
        "content.fg.tertiary": "neutral.text.tertiary",
        "content.border.subtle": "neutral.border.subtle",
        "content.border.strong": "neutral.border.strong",
        "action.primary.bg.default": "brand.primary.500",
        "action.primary.bg.hover": "brand.primary.600",
        "action.primary.bg.pressed": "brand.primary.700",
        "action.primary.fg.default": "neutral.text.on-brand",
        "action.primary.fg.hover": "neutral.text.on-brand",
        "action.primary.fg.pressed": "neutral.text.on-brand",
        "action.primary.focus": "brand.primary.300",
        "action.secondary.bg.default": "neutral.surface.secondary",
        "action.secondary.fg.default": "brand.primary.800",
        "action.secondary.border.default": "neutral.border.subtle",
        "action.disabled.bg": "state.disabled.bg",
        "action.disabled.fg": "state.disabled.fg",
        "action.disabled.border": "state.disabled.border",
        "action.selected.bg": "state.selected.bg",
        "action.selected.fg": "brand.primary.800",
        "action.selected.border": "state.selected.border",
        "action.selected.icon": "brand.primary.800",
        "input.bg": "neutral.surface.secondary",
        "input.fg": "neutral.text.primary",
        "input.placeholder": "neutral.text.tertiary",
        "input.border": "neutral.border.subtle",
        "input.focus": "brand.primary.300",
        "input.error": "state.error.fg",
        "input.success": "state.success.fg",
        "switch.track.off": "neutral.border.strong",
        "switch.track.on": "brand.primary.500",
        "switch.thumb": "neutral.text.inverse",
        "feedback.success.fg": "state.success.fg",
        "feedback.success.bg": "state.success.bg",
        "feedback.warning.fg": "state.warning.fg",
        "feedback.warning.bg": "state.warning.bg",
        "feedback.error.fg": "state.error.fg",
        "feedback.error.bg": "state.error.bg",
        "feedback.info.fg": "state.info.fg",
        "feedback.info.bg": "state.info.bg",
        "nav.bar.bg": "neutral.surface.primary",
        "nav.bar.fg": "neutral.text.primary",
        "nav.bar.icon": "neutral.text.secondary",
        "nav.bar.border": "neutral.border.subtle",
        "nav.tab.bg": "neutral.surface.primary",
        "nav.tab.fg.default": "neutral.text.tertiary",
        "nav.tab.fg.active": "brand.primary.800",
        "nav.tab.icon.default": "neutral.text.tertiary",
        "nav.tab.icon.active": "brand.primary.800",
        "nav.tab.border": "neutral.border.subtle",
        "overlay.modal.bg": "neutral.surface.primary",
        "overlay.sheet.bg": "neutral.surface.primary",
        "overlay.backdrop": "overlay.backdrop",
        "overlay.border": "neutral.border.subtle",
        "overlay.handle": "neutral.border.strong",
        "badge.default.bg": "brand.primary.500",
        "badge.default.fg": "neutral.text.on-brand",
        "tag.default.bg": "neutral.surface.secondary",
        "tag.default.fg": "neutral.text.secondary"
      }
    },
    "dark": {
      "primitives": {
        "brand.primary.300": "#FF9EA1",
        "brand.primary.500": "#FF5A5F",
        "brand.primary.600": "#FF7478",
        "brand.primary.700": "#E14B50",
        "brand.primary.800": "#C8394F",
        "neutral.bg.canvas": "#0B0D12",
        "neutral.bg.grouped": "#11151D",
        "neutral.surface.primary": "#151A24",
        "neutral.surface.secondary": "#1C2431",
        "neutral.text.primary": "#F5F7FB",
        "neutral.text.secondary": "#B5BCCD",
        "neutral.text.tertiary": "#8B95AA",
        "neutral.text.inverse": "#FFFFFF",
        "neutral.text.on-brand": "#111318",
        "neutral.border.subtle": "#2A3242",
        "neutral.border.strong": "#3A465B",
        "state.disabled.bg": "#262F3E",
        "state.disabled.fg": "#8B96AB",
        "state.disabled.border": "#3A465B",
        "state.selected.bg": "#40242A",
        "state.selected.border": "#FF7A7E",
        "state.success.fg": "#6EE68E",
        "state.success.bg": "#163424",
        "state.warning.fg": "#FFC874",
        "state.warning.bg": "#3D2B12",
        "state.error.fg": "#FF8A8E",
        "state.error.bg": "#3A1A1D",
        "state.info.fg": "#7BB8FF",
        "state.info.bg": "#142E4F",
        "overlay.backdrop": "rgba(3,6,10,0.58)"
      },
      "roles": {
        "surface.canvas": "neutral.bg.canvas",
        "surface.grouped": "neutral.bg.grouped",
        "surface.card": "neutral.surface.primary",
        "surface.input": "neutral.surface.secondary",
        "surface.pressed": "neutral.bg.grouped",
        "content.fg.primary": "neutral.text.primary",
        "content.fg.secondary": "neutral.text.secondary",
        "content.fg.tertiary": "neutral.text.tertiary",
        "content.border.subtle": "neutral.border.subtle",
        "content.border.strong": "neutral.border.strong",
        "action.primary.bg.default": "brand.primary.500",
        "action.primary.bg.hover": "brand.primary.600",
        "action.primary.bg.pressed": "brand.primary.700",
        "action.primary.fg.default": "neutral.text.on-brand",
        "action.primary.fg.hover": "neutral.text.on-brand",
        "action.primary.fg.pressed": "neutral.text.on-brand",
        "action.primary.focus": "brand.primary.300",
        "action.secondary.bg.default": "neutral.surface.secondary",
        "action.secondary.fg.default": "brand.primary.500",
        "action.secondary.border.default": "neutral.border.subtle",
        "action.disabled.bg": "state.disabled.bg",
        "action.disabled.fg": "state.disabled.fg",
        "action.disabled.border": "state.disabled.border",
        "action.selected.bg": "state.selected.bg",
        "action.selected.fg": "brand.primary.500",
        "action.selected.border": "state.selected.border",
        "action.selected.icon": "brand.primary.500",
        "input.bg": "neutral.surface.secondary",
        "input.fg": "neutral.text.primary",
        "input.placeholder": "neutral.text.tertiary",
        "input.border": "neutral.border.subtle",
        "input.focus": "brand.primary.300",
        "input.error": "state.error.fg",
        "input.success": "state.success.fg",
        "switch.track.off": "neutral.border.strong",
        "switch.track.on": "brand.primary.500",
        "switch.thumb": "neutral.text.inverse",
        "feedback.success.fg": "state.success.fg",
        "feedback.success.bg": "state.success.bg",
        "feedback.warning.fg": "state.warning.fg",
        "feedback.warning.bg": "state.warning.bg",
        "feedback.error.fg": "state.error.fg",
        "feedback.error.bg": "state.error.bg",
        "feedback.info.fg": "state.info.fg",
        "feedback.info.bg": "state.info.bg",
        "nav.bar.bg": "neutral.surface.primary",
        "nav.bar.fg": "neutral.text.primary",
        "nav.bar.icon": "neutral.text.secondary",
        "nav.bar.border": "neutral.border.subtle",
        "nav.tab.bg": "neutral.surface.primary",
        "nav.tab.fg.default": "neutral.text.tertiary",
        "nav.tab.fg.active": "brand.primary.500",
        "nav.tab.icon.default": "neutral.text.tertiary",
        "nav.tab.icon.active": "brand.primary.500",
        "nav.tab.border": "neutral.border.subtle",
        "overlay.modal.bg": "neutral.surface.primary",
        "overlay.sheet.bg": "neutral.surface.primary",
        "overlay.backdrop": "overlay.backdrop",
        "overlay.border": "neutral.border.subtle",
        "overlay.handle": "neutral.border.strong",
        "badge.default.bg": "brand.primary.500",
        "badge.default.fg": "neutral.text.on-brand",
        "tag.default.bg": "neutral.surface.secondary",
        "tag.default.fg": "neutral.text.secondary"
      }
    }
  },
  "preview": {
    "defaultTheme": "light",
    "storageKey": "design-brand-aa-preview-theme",
    "cssVarToRole": {
      "--pv-bg-base": "surface.canvas",
      "--pv-bg-grouped": "surface.grouped",
      "--pv-surface-primary": "surface.card",
      "--pv-surface-secondary": "surface.input",
      "--pv-text-primary": "content.fg.primary",
      "--pv-text-secondary": "content.fg.secondary",
      "--pv-text-tertiary": "content.fg.tertiary",
      "--pv-border-subtle": "content.border.subtle",
      "--pv-primary-default": "action.primary.bg.default",
      "--pv-primary-hover": "action.primary.bg.hover",
      "--pv-primary-pressed": "action.primary.bg.pressed",
      "--pv-primary-fg": "action.primary.fg.default",
      "--pv-secondary-fg": "action.secondary.fg.default",
      "--pv-primary-focus": "action.primary.focus",
      "--pv-selected-bg": "action.selected.bg",
      "--pv-selected-border": "action.selected.border",
      "--pv-nav-active": "nav.tab.fg.active",
      "--pv-disabled-bg": "action.disabled.bg",
      "--pv-disabled-fg": "action.disabled.fg",
      "--pv-success": "feedback.success.fg",
      "--pv-success-bg": "feedback.success.bg",
      "--pv-warning": "feedback.warning.fg",
      "--pv-warning-bg": "feedback.warning.bg",
      "--pv-error": "feedback.error.fg",
      "--pv-error-bg": "feedback.error.bg"
    }
  },
  "usage": {
    "primitives": {
      "brand.primary.500": "品牌主色，固定 #FF5A5F",
      "brand.primary.600": "主色悬浮态",
      "brand.primary.700": "主色按下态",
      "brand.primary.800": "亮色中的高可读品牌文案（更明快但仍满足 AA）",
      "neutral.text.on-brand": "主色背景上的文本（AA 4.5+）",
      "state.disabled.fg": "禁用文本",
      "state.selected.bg": "选中背景",
      "state.success.fg": "成功语义前景",
      "state.warning.fg": "警告语义前景",
      "state.error.fg": "错误语义前景（亮色提亮）",
      "state.info.fg": "信息语义前景"
    },
    "roles": {
      "action.primary.bg.default": "主按钮默认背景",
      "action.primary.fg.default": "主按钮默认文本",
      "action.secondary.fg.default": "次按钮文本",
      "action.selected.fg": "选中态文本",
      "input.error": "输入错误边框",
      "input.success": "输入成功边框",
      "feedback.success.bg": "成功提示背景",
      "feedback.error.bg": "错误提示背景",
      "nav.tab.fg.active": "底部导航激活文本",
      "badge.default.bg": "徽标默认背景"
    }
  },
  "componentMatrix": [
    {
      "name": "Button",
      "rows": [
        {
          "state": "default",
          "slot": "bg",
          "light": "action.primary.bg.default",
          "dark": "action.primary.bg.default"
        },
        {
          "state": "default",
          "slot": "text",
          "light": "action.primary.fg.default",
          "dark": "action.primary.fg.default"
        },
        {
          "state": "hover",
          "slot": "bg",
          "light": "action.primary.bg.hover",
          "dark": "action.primary.bg.hover"
        },
        {
          "state": "hover",
          "slot": "text",
          "light": "action.primary.fg.hover",
          "dark": "action.primary.fg.hover"
        },
        {
          "state": "pressed",
          "slot": "bg",
          "light": "action.primary.bg.pressed",
          "dark": "action.primary.bg.pressed"
        },
        {
          "state": "pressed",
          "slot": "text",
          "light": "action.primary.fg.pressed",
          "dark": "action.primary.fg.pressed"
        },
        {
          "state": "focus",
          "slot": "border",
          "light": "action.primary.focus",
          "dark": "action.primary.focus"
        },
        {
          "state": "disabled",
          "slot": "bg",
          "light": "action.disabled.bg",
          "dark": "action.disabled.bg"
        },
        {
          "state": "disabled",
          "slot": "text",
          "light": "action.disabled.fg",
          "dark": "action.disabled.fg"
        },
        {
          "state": "disabled",
          "slot": "border",
          "light": "action.disabled.border",
          "dark": "action.disabled.border"
        }
      ]
    },
    {
      "name": "Input",
      "rows": [
        {
          "state": "default",
          "slot": "bg",
          "light": "input.bg",
          "dark": "input.bg"
        },
        {
          "state": "default",
          "slot": "text",
          "light": "input.fg",
          "dark": "input.fg"
        },
        {
          "state": "default",
          "slot": "border",
          "light": "input.border",
          "dark": "input.border"
        },
        {
          "state": "focus",
          "slot": "border",
          "light": "input.focus",
          "dark": "input.focus"
        },
        {
          "state": "disabled",
          "slot": "bg",
          "light": "action.disabled.bg",
          "dark": "action.disabled.bg"
        },
        {
          "state": "disabled",
          "slot": "text",
          "light": "action.disabled.fg",
          "dark": "action.disabled.fg"
        },
        {
          "state": "error",
          "slot": "border",
          "light": "input.error",
          "dark": "input.error"
        },
        {
          "state": "success",
          "slot": "border",
          "light": "input.success",
          "dark": "input.success"
        }
      ]
    },
    {
      "name": "Textarea",
      "rows": [
        {
          "state": "default",
          "slot": "bg",
          "light": "input.bg",
          "dark": "input.bg"
        },
        {
          "state": "default",
          "slot": "text",
          "light": "input.fg",
          "dark": "input.fg"
        },
        {
          "state": "default",
          "slot": "border",
          "light": "input.border",
          "dark": "input.border"
        },
        {
          "state": "focus",
          "slot": "border",
          "light": "input.focus",
          "dark": "input.focus"
        },
        {
          "state": "error",
          "slot": "border",
          "light": "input.error",
          "dark": "input.error"
        },
        {
          "state": "disabled",
          "slot": "bg",
          "light": "action.disabled.bg",
          "dark": "action.disabled.bg"
        },
        {
          "state": "disabled",
          "slot": "text",
          "light": "action.disabled.fg",
          "dark": "action.disabled.fg"
        }
      ]
    },
    {
      "name": "Select",
      "rows": [
        {
          "state": "default",
          "slot": "bg",
          "light": "input.bg",
          "dark": "input.bg"
        },
        {
          "state": "default",
          "slot": "text",
          "light": "input.fg",
          "dark": "input.fg"
        },
        {
          "state": "default",
          "slot": "icon",
          "light": "content.fg.secondary",
          "dark": "content.fg.secondary"
        },
        {
          "state": "default",
          "slot": "border",
          "light": "input.border",
          "dark": "input.border"
        },
        {
          "state": "focus",
          "slot": "border",
          "light": "input.focus",
          "dark": "input.focus"
        },
        {
          "state": "disabled",
          "slot": "bg",
          "light": "action.disabled.bg",
          "dark": "action.disabled.bg"
        },
        {
          "state": "disabled",
          "slot": "text",
          "light": "action.disabled.fg",
          "dark": "action.disabled.fg"
        }
      ]
    },
    {
      "name": "Checkbox",
      "rows": [
        {
          "state": "default",
          "slot": "bg",
          "light": "surface.card",
          "dark": "surface.card"
        },
        {
          "state": "default",
          "slot": "border",
          "light": "content.border.strong",
          "dark": "content.border.strong"
        },
        {
          "state": "selected",
          "slot": "bg",
          "light": "action.primary.bg.default",
          "dark": "action.primary.bg.default"
        },
        {
          "state": "selected",
          "slot": "icon",
          "light": "action.primary.fg.default",
          "dark": "action.primary.fg.default"
        },
        {
          "state": "selected",
          "slot": "border",
          "light": "action.primary.bg.default",
          "dark": "action.primary.bg.default"
        },
        {
          "state": "disabled",
          "slot": "bg",
          "light": "action.disabled.bg",
          "dark": "action.disabled.bg"
        },
        {
          "state": "disabled",
          "slot": "icon",
          "light": "action.disabled.fg",
          "dark": "action.disabled.fg"
        }
      ]
    },
    {
      "name": "Radio",
      "rows": [
        {
          "state": "default",
          "slot": "bg",
          "light": "surface.card",
          "dark": "surface.card"
        },
        {
          "state": "default",
          "slot": "border",
          "light": "content.border.strong",
          "dark": "content.border.strong"
        },
        {
          "state": "selected",
          "slot": "bg",
          "light": "action.selected.bg",
          "dark": "action.selected.bg"
        },
        {
          "state": "selected",
          "slot": "icon",
          "light": "action.selected.icon",
          "dark": "action.selected.icon"
        },
        {
          "state": "selected",
          "slot": "border",
          "light": "action.selected.border",
          "dark": "action.selected.border"
        },
        {
          "state": "disabled",
          "slot": "bg",
          "light": "action.disabled.bg",
          "dark": "action.disabled.bg"
        },
        {
          "state": "disabled",
          "slot": "icon",
          "light": "action.disabled.fg",
          "dark": "action.disabled.fg"
        }
      ]
    },
    {
      "name": "Switch",
      "rows": [
        {
          "state": "default",
          "slot": "bg",
          "light": "switch.track.off",
          "dark": "switch.track.off"
        },
        {
          "state": "default",
          "slot": "icon",
          "light": "switch.thumb",
          "dark": "switch.thumb"
        },
        {
          "state": "selected",
          "slot": "bg",
          "light": "switch.track.on",
          "dark": "switch.track.on"
        },
        {
          "state": "selected",
          "slot": "icon",
          "light": "switch.thumb",
          "dark": "switch.thumb"
        },
        {
          "state": "disabled",
          "slot": "bg",
          "light": "action.disabled.bg",
          "dark": "action.disabled.bg"
        },
        {
          "state": "disabled",
          "slot": "border",
          "light": "action.disabled.border",
          "dark": "action.disabled.border"
        }
      ]
    },
    {
      "name": "Segmented",
      "rows": [
        {
          "state": "default",
          "slot": "bg",
          "light": "surface.input",
          "dark": "surface.input"
        },
        {
          "state": "default",
          "slot": "border",
          "light": "content.border.subtle",
          "dark": "content.border.subtle"
        },
        {
          "state": "default",
          "slot": "text",
          "light": "content.fg.secondary",
          "dark": "content.fg.secondary"
        },
        {
          "state": "selected",
          "slot": "bg",
          "light": "action.selected.bg",
          "dark": "action.selected.bg"
        },
        {
          "state": "selected",
          "slot": "text",
          "light": "action.selected.fg",
          "dark": "action.selected.fg"
        },
        {
          "state": "selected",
          "slot": "border",
          "light": "action.selected.border",
          "dark": "action.selected.border"
        }
      ]
    },
    {
      "name": "Chip",
      "rows": [
        {
          "state": "default",
          "slot": "bg",
          "light": "surface.input",
          "dark": "surface.input"
        },
        {
          "state": "default",
          "slot": "text",
          "light": "content.fg.secondary",
          "dark": "content.fg.secondary"
        },
        {
          "state": "default",
          "slot": "border",
          "light": "content.border.subtle",
          "dark": "content.border.subtle"
        },
        {
          "state": "selected",
          "slot": "bg",
          "light": "action.selected.bg",
          "dark": "action.selected.bg"
        },
        {
          "state": "selected",
          "slot": "text",
          "light": "action.selected.fg",
          "dark": "action.selected.fg"
        },
        {
          "state": "selected",
          "slot": "border",
          "light": "action.selected.border",
          "dark": "action.selected.border"
        },
        {
          "state": "disabled",
          "slot": "text",
          "light": "action.disabled.fg",
          "dark": "action.disabled.fg"
        }
      ]
    },
    {
      "name": "Badge",
      "rows": [
        {
          "state": "default",
          "slot": "bg",
          "light": "badge.default.bg",
          "dark": "badge.default.bg"
        },
        {
          "state": "default",
          "slot": "text",
          "light": "badge.default.fg",
          "dark": "badge.default.fg"
        },
        {
          "state": "success",
          "slot": "bg",
          "light": "feedback.success.bg",
          "dark": "feedback.success.bg"
        },
        {
          "state": "success",
          "slot": "text",
          "light": "feedback.success.fg",
          "dark": "feedback.success.fg"
        },
        {
          "state": "error",
          "slot": "bg",
          "light": "feedback.error.bg",
          "dark": "feedback.error.bg"
        },
        {
          "state": "error",
          "slot": "text",
          "light": "feedback.error.fg",
          "dark": "feedback.error.fg"
        }
      ]
    },
    {
      "name": "Tag",
      "rows": [
        {
          "state": "default",
          "slot": "bg",
          "light": "tag.default.bg",
          "dark": "tag.default.bg"
        },
        {
          "state": "default",
          "slot": "text",
          "light": "tag.default.fg",
          "dark": "tag.default.fg"
        },
        {
          "state": "warning",
          "slot": "bg",
          "light": "feedback.warning.bg",
          "dark": "feedback.warning.bg"
        },
        {
          "state": "warning",
          "slot": "text",
          "light": "feedback.warning.fg",
          "dark": "feedback.warning.fg"
        },
        {
          "state": "success",
          "slot": "bg",
          "light": "feedback.success.bg",
          "dark": "feedback.success.bg"
        },
        {
          "state": "success",
          "slot": "text",
          "light": "feedback.success.fg",
          "dark": "feedback.success.fg"
        }
      ]
    },
    {
      "name": "NavBar",
      "rows": [
        {
          "state": "default",
          "slot": "bg",
          "light": "nav.bar.bg",
          "dark": "nav.bar.bg"
        },
        {
          "state": "default",
          "slot": "text",
          "light": "nav.bar.fg",
          "dark": "nav.bar.fg"
        },
        {
          "state": "default",
          "slot": "icon",
          "light": "nav.bar.icon",
          "dark": "nav.bar.icon"
        },
        {
          "state": "default",
          "slot": "border",
          "light": "nav.bar.border",
          "dark": "nav.bar.border"
        },
        {
          "state": "pressed",
          "slot": "bg",
          "light": "surface.pressed",
          "dark": "surface.pressed"
        }
      ]
    },
    {
      "name": "TabBar",
      "rows": [
        {
          "state": "default",
          "slot": "bg",
          "light": "nav.tab.bg",
          "dark": "nav.tab.bg"
        },
        {
          "state": "default",
          "slot": "text",
          "light": "nav.tab.fg.default",
          "dark": "nav.tab.fg.default"
        },
        {
          "state": "default",
          "slot": "icon",
          "light": "nav.tab.icon.default",
          "dark": "nav.tab.icon.default"
        },
        {
          "state": "selected",
          "slot": "text",
          "light": "nav.tab.fg.active",
          "dark": "nav.tab.fg.active"
        },
        {
          "state": "selected",
          "slot": "icon",
          "light": "nav.tab.icon.active",
          "dark": "nav.tab.icon.active"
        },
        {
          "state": "default",
          "slot": "border",
          "light": "nav.tab.border",
          "dark": "nav.tab.border"
        }
      ]
    },
    {
      "name": "ListItem",
      "rows": [
        {
          "state": "default",
          "slot": "bg",
          "light": "surface.card",
          "dark": "surface.card"
        },
        {
          "state": "default",
          "slot": "text",
          "light": "content.fg.primary",
          "dark": "content.fg.primary"
        },
        {
          "state": "default",
          "slot": "border",
          "light": "content.border.subtle",
          "dark": "content.border.subtle"
        },
        {
          "state": "pressed",
          "slot": "bg",
          "light": "surface.pressed",
          "dark": "surface.pressed"
        },
        {
          "state": "selected",
          "slot": "bg",
          "light": "action.selected.bg",
          "dark": "action.selected.bg"
        },
        {
          "state": "selected",
          "slot": "border",
          "light": "action.selected.border",
          "dark": "action.selected.border"
        },
        {
          "state": "selected",
          "slot": "text",
          "light": "action.selected.fg",
          "dark": "action.selected.fg"
        }
      ]
    },
    {
      "name": "Card",
      "rows": [
        {
          "state": "default",
          "slot": "bg",
          "light": "surface.card",
          "dark": "surface.card"
        },
        {
          "state": "default",
          "slot": "text",
          "light": "content.fg.primary",
          "dark": "content.fg.primary"
        },
        {
          "state": "default",
          "slot": "border",
          "light": "content.border.subtle",
          "dark": "content.border.subtle"
        },
        {
          "state": "hover",
          "slot": "border",
          "light": "content.border.strong",
          "dark": "content.border.strong"
        },
        {
          "state": "pressed",
          "slot": "bg",
          "light": "surface.pressed",
          "dark": "surface.pressed"
        }
      ]
    },
    {
      "name": "Toast",
      "rows": [
        {
          "state": "default",
          "slot": "bg",
          "light": "surface.card",
          "dark": "surface.card"
        },
        {
          "state": "default",
          "slot": "text",
          "light": "content.fg.primary",
          "dark": "content.fg.primary"
        },
        {
          "state": "default",
          "slot": "border",
          "light": "content.border.subtle",
          "dark": "content.border.subtle"
        },
        {
          "state": "success",
          "slot": "icon",
          "light": "feedback.success.fg",
          "dark": "feedback.success.fg"
        },
        {
          "state": "error",
          "slot": "icon",
          "light": "feedback.error.fg",
          "dark": "feedback.error.fg"
        },
        {
          "state": "info",
          "slot": "icon",
          "light": "feedback.info.fg",
          "dark": "feedback.info.fg"
        }
      ]
    },
    {
      "name": "Modal",
      "rows": [
        {
          "state": "default",
          "slot": "bg",
          "light": "overlay.modal.bg",
          "dark": "overlay.modal.bg"
        },
        {
          "state": "default",
          "slot": "text",
          "light": "content.fg.primary",
          "dark": "content.fg.primary"
        },
        {
          "state": "default",
          "slot": "border",
          "light": "overlay.border",
          "dark": "overlay.border"
        },
        {
          "state": "default",
          "slot": "backdrop",
          "light": "overlay.backdrop",
          "dark": "overlay.backdrop"
        }
      ]
    },
    {
      "name": "BottomSheet",
      "rows": [
        {
          "state": "default",
          "slot": "bg",
          "light": "overlay.sheet.bg",
          "dark": "overlay.sheet.bg"
        },
        {
          "state": "default",
          "slot": "text",
          "light": "content.fg.primary",
          "dark": "content.fg.primary"
        },
        {
          "state": "default",
          "slot": "border",
          "light": "overlay.border",
          "dark": "overlay.border"
        },
        {
          "state": "default",
          "slot": "handle",
          "light": "overlay.handle",
          "dark": "overlay.handle"
        },
        {
          "state": "default",
          "slot": "backdrop",
          "light": "overlay.backdrop",
          "dark": "overlay.backdrop"
        }
      ]
    }
  ],
  "rules": [
    "品牌主色固定为 #FF5A5F，交互态围绕主色明暗变化，不更换品牌主色。",
    "主按钮文本统一使用 action.primary.fg.*，确保默认/悬浮/按下均满足 AA 4.5:1。",
    "亮色主题优先提升清爽感；当品牌红用于文本时，最低对比度仍必须 >= 4.5:1。",
    "禁用态使用独立中性色，不使用主色透明度直接降权。",
    "反馈语义必须成对定义 fg/bg，组件不得跨语义挪用。",
    "规范区永远并列展示 Light / Dark，预览区切换仅用于体感验证。",
    "组件 token 只引用 roles，不直接引用 primitives，避免跨组件出现颜色分叉。",
    "对比度校验只针对明确声明的 bg+text 配对，禁止隐式继承造成漏检。"
  ]
};

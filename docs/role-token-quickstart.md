# Role Token 快速上手（design）

## 先记住这 3 条

- 业务组件只用 `role`，不要直接拿 `primitive`。
- 先选语义再选状态：`surface/content/action/input/feedback/nav/overlay`。
- 涉及文本可读性时，优先复用已有 `fg` 角色，避免新建颜色绕过 AA。

## 高频 Role（优先掌握）

以下是按 `componentMatrix` 使用频次整理的高频项，覆盖绝大多数页面场景。

| Role | 何时使用 | Light/Dark Primitive |
|---|---|---|
| `action.disabled.bg` | 所有禁用态背景 | `state.disabled.bg / state.disabled.bg` |
| `action.disabled.fg` | 所有禁用态文本/图标 | `state.disabled.fg / state.disabled.fg` |
| `surface.card` | 卡片、列表项、toast 等主容器底色 | `neutral.surface.primary / neutral.surface.primary` |
| `content.fg.primary` | 主文案 | `neutral.text.primary / neutral.text.primary` |
| `content.border.subtle` | 默认边框、弱分割 | `neutral.border.subtle / neutral.border.subtle` |
| `action.selected.bg` | 选中态背景 | `state.selected.bg / state.selected.bg` |
| `action.selected.border` | 选中态边框 | `state.selected.border / state.selected.border` |
| `action.primary.bg.default` | 主按钮默认背景 | `brand.primary.500 / brand.primary.500` |
| `input.bg` | 输入控件背景 | `neutral.surface.secondary / neutral.surface.secondary` |
| `input.fg` | 输入控件文本 | `neutral.text.primary / neutral.text.primary` |
| `input.border` | 输入控件默认边框 | `neutral.border.subtle / neutral.border.subtle` |
| `input.focus` | 输入控件聚焦边框 | `brand.primary.300 / brand.primary.300` |
| `content.fg.secondary` | 次级文本/说明文本 | `neutral.text.secondary / neutral.text.secondary` |
| `content.border.strong` | 强调边框（如悬浮、控件强调） | `neutral.border.strong / neutral.border.strong` |
| `action.selected.fg` | 选中态文本 | `brand.primary.800 / brand.primary.500` |
| `surface.pressed` | 按压态容器背景 | `neutral.bg.grouped / neutral.bg.grouped` |

## 常见组件选型模板

### 主按钮

- 背景：`action.primary.bg.default`（hover 用 `action.primary.bg.hover`，pressed 用 `action.primary.bg.pressed`）
- 文本：`action.primary.fg.default`（hover/pressed 对应 `action.primary.fg.hover|pressed`）
- 焦点：`action.primary.focus`
- 禁用：`action.disabled.bg` + `action.disabled.fg` + `action.disabled.border`

### 输入框

- 背景：`input.bg`
- 文本：`input.fg`
- 默认边框：`input.border`
- 聚焦边框：`input.focus`
- 校验：`input.error` / `input.success`
- 禁用：`action.disabled.bg` + `action.disabled.fg`

### 卡片/列表项

- 默认背景：`surface.card`
- 按压背景：`surface.pressed`
- 主文本：`content.fg.primary`
- 次文本：`content.fg.secondary`
- 默认边框：`content.border.subtle`

### 底部导航

- 容器背景：`nav.tab.bg`
- 默认图文：`nav.tab.fg.default` + `nav.tab.icon.default`
- 激活图文：`nav.tab.fg.active` + `nav.tab.icon.active`
- 分割边框：`nav.tab.border`

## 容易踩坑

- 把品牌色直接当正文色：应优先用 `content.fg.primary/secondary`。
- 新建“差不多”的 role：先检查 `docs/role-token-guide.md` 是否已有同义项。
- 只改 light 不改 dark：Role 名称固定时要一起检查双主题映射。

## 进一步查看

- 全量映射与组件矩阵：`docs/role-token-guide.md`
- Primitive 原子色用途：`docs/primitive-token-guide.md`
- 提交流程：`node ./scripts/check-and-build.mjs`

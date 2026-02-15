# Role Token 用途对照（design）

## 使用原则

- Role 是语义层，承接 Primitive 并直接服务组件状态矩阵。
- 组件开发与设计标注优先使用 Role，不直接引用 Primitive。
- Role 可在 light/dark 绑定不同 Primitive，但语义名称保持稳定。
- 每次修改 Role 或其映射后，执行：`node ./scripts/check-and-build.mjs`。

## 命名空间语义

- `surface.*`：容器与表面层级（页面、卡片、分组、按压态）
- `content.*`：正文与边框内容层级
- `action.*`：可交互操作（主次按钮、选中、禁用）
- `input.*`：输入类组件语义（文本、边框、聚焦、校验）
- `feedback.*`：反馈语义（success/warning/error/info）
- `nav.*`：导航体系（顶部/底部条与标签）
- `overlay.*`：浮层体系（modal/sheet/backdrop）
- `switch.*`：开关专用轨道与滑块
- `badge.*`：徽标类颜色语义
- `tag.*`：标签类颜色语义

## 主题差异重点

- 共 5 个 Role 在 light/dark 下引用不同 Primitive：
- `action.secondary.fg.default`、`action.selected.fg`、`action.selected.icon`、`nav.tab.fg.active`、`nav.tab.icon.active`

## 全量映射表（64 个）

| Role | Light 引用 Primitive | Dark 引用 Primitive | 组件状态使用位置 | 预览映射变量 |
|---|---|---|---|---|
| `action.disabled.bg` | `state.disabled.bg` | `state.disabled.bg` | Button/disabled/bg<br/>Checkbox/disabled/bg<br/>Input/disabled/bg<br/>Radio/disabled/bg<br/>Select/disabled/bg<br/>Switch/disabled/bg<br/>Textarea/disabled/bg | --pv-disabled-bg |
| `action.disabled.border` | `state.disabled.border` | `state.disabled.border` | Button/disabled/border<br/>Switch/disabled/border | - |
| `action.disabled.fg` | `state.disabled.fg` | `state.disabled.fg` | Button/disabled/text<br/>Checkbox/disabled/icon<br/>Chip/disabled/text<br/>Input/disabled/text<br/>Radio/disabled/icon<br/>Select/disabled/text<br/>Textarea/disabled/text | --pv-disabled-fg |
| `action.primary.bg.default` | `brand.primary.500` | `brand.primary.500` | Button/default/bg<br/>Checkbox/selected/bg<br/>Checkbox/selected/border | --pv-primary-default |
| `action.primary.bg.hover` | `brand.primary.600` | `brand.primary.600` | Button/hover/bg | --pv-primary-hover |
| `action.primary.bg.pressed` | `brand.primary.700` | `brand.primary.700` | Button/pressed/bg | --pv-primary-pressed |
| `action.primary.fg.default` | `neutral.text.on-brand` | `neutral.text.on-brand` | Button/default/text<br/>Checkbox/selected/icon | --pv-primary-fg |
| `action.primary.fg.hover` | `neutral.text.on-brand` | `neutral.text.on-brand` | Button/hover/text | - |
| `action.primary.fg.pressed` | `neutral.text.on-brand` | `neutral.text.on-brand` | Button/pressed/text | - |
| `action.primary.focus` | `brand.primary.300` | `brand.primary.300` | Button/focus/border | --pv-primary-focus |
| `action.secondary.bg.default` | `neutral.surface.secondary` | `neutral.surface.secondary` | - | - |
| `action.secondary.border.default` | `neutral.border.subtle` | `neutral.border.subtle` | - | - |
| `action.secondary.fg.default` | `brand.primary.800` | `brand.primary.500` | - | --pv-secondary-fg |
| `action.selected.bg` | `state.selected.bg` | `state.selected.bg` | Chip/selected/bg<br/>ListItem/selected/bg<br/>Radio/selected/bg<br/>Segmented/selected/bg | --pv-selected-bg |
| `action.selected.border` | `state.selected.border` | `state.selected.border` | Chip/selected/border<br/>ListItem/selected/border<br/>Radio/selected/border<br/>Segmented/selected/border | --pv-selected-border |
| `action.selected.fg` | `brand.primary.800` | `brand.primary.500` | Chip/selected/text<br/>ListItem/selected/text<br/>Segmented/selected/text | - |
| `action.selected.icon` | `brand.primary.800` | `brand.primary.500` | Radio/selected/icon | - |
| `badge.default.bg` | `brand.primary.500` | `brand.primary.500` | Badge/default/bg | - |
| `badge.default.fg` | `neutral.text.on-brand` | `neutral.text.on-brand` | Badge/default/text | - |
| `content.border.strong` | `neutral.border.strong` | `neutral.border.strong` | Card/hover/border<br/>Checkbox/default/border<br/>Radio/default/border | - |
| `content.border.subtle` | `neutral.border.subtle` | `neutral.border.subtle` | Card/default/border<br/>Chip/default/border<br/>ListItem/default/border<br/>Segmented/default/border<br/>Toast/default/border | --pv-border-subtle |
| `content.fg.primary` | `neutral.text.primary` | `neutral.text.primary` | BottomSheet/default/text<br/>Card/default/text<br/>ListItem/default/text<br/>Modal/default/text<br/>Toast/default/text | --pv-text-primary |
| `content.fg.secondary` | `neutral.text.secondary` | `neutral.text.secondary` | Chip/default/text<br/>Segmented/default/text<br/>Select/default/icon | --pv-text-secondary |
| `content.fg.tertiary` | `neutral.text.tertiary` | `neutral.text.tertiary` | - | --pv-text-tertiary |
| `feedback.error.bg` | `state.error.bg` | `state.error.bg` | Badge/error/bg | --pv-error-bg |
| `feedback.error.fg` | `state.error.fg` | `state.error.fg` | Badge/error/text<br/>Toast/error/icon | --pv-error |
| `feedback.info.bg` | `state.info.bg` | `state.info.bg` | - | - |
| `feedback.info.fg` | `state.info.fg` | `state.info.fg` | Toast/info/icon | - |
| `feedback.success.bg` | `state.success.bg` | `state.success.bg` | Badge/success/bg<br/>Tag/success/bg | --pv-success-bg |
| `feedback.success.fg` | `state.success.fg` | `state.success.fg` | Badge/success/text<br/>Tag/success/text<br/>Toast/success/icon | --pv-success |
| `feedback.warning.bg` | `state.warning.bg` | `state.warning.bg` | Tag/warning/bg | --pv-warning-bg |
| `feedback.warning.fg` | `state.warning.fg` | `state.warning.fg` | Tag/warning/text | --pv-warning |
| `input.bg` | `neutral.surface.secondary` | `neutral.surface.secondary` | Input/default/bg<br/>Select/default/bg<br/>Textarea/default/bg | - |
| `input.border` | `neutral.border.subtle` | `neutral.border.subtle` | Input/default/border<br/>Select/default/border<br/>Textarea/default/border | - |
| `input.error` | `state.error.fg` | `state.error.fg` | Input/error/border<br/>Textarea/error/border | - |
| `input.fg` | `neutral.text.primary` | `neutral.text.primary` | Input/default/text<br/>Select/default/text<br/>Textarea/default/text | - |
| `input.focus` | `brand.primary.300` | `brand.primary.300` | Input/focus/border<br/>Select/focus/border<br/>Textarea/focus/border | - |
| `input.placeholder` | `neutral.text.tertiary` | `neutral.text.tertiary` | - | - |
| `input.success` | `state.success.fg` | `state.success.fg` | Input/success/border | - |
| `nav.bar.bg` | `neutral.surface.primary` | `neutral.surface.primary` | NavBar/default/bg | - |
| `nav.bar.border` | `neutral.border.subtle` | `neutral.border.subtle` | NavBar/default/border | - |
| `nav.bar.fg` | `neutral.text.primary` | `neutral.text.primary` | NavBar/default/text | - |
| `nav.bar.icon` | `neutral.text.secondary` | `neutral.text.secondary` | NavBar/default/icon | - |
| `nav.tab.bg` | `neutral.surface.primary` | `neutral.surface.primary` | TabBar/default/bg | - |
| `nav.tab.border` | `neutral.border.subtle` | `neutral.border.subtle` | TabBar/default/border | - |
| `nav.tab.fg.active` | `brand.primary.800` | `brand.primary.500` | TabBar/selected/text | --pv-nav-active |
| `nav.tab.fg.default` | `neutral.text.tertiary` | `neutral.text.tertiary` | TabBar/default/text | - |
| `nav.tab.icon.active` | `brand.primary.800` | `brand.primary.500` | TabBar/selected/icon | - |
| `nav.tab.icon.default` | `neutral.text.tertiary` | `neutral.text.tertiary` | TabBar/default/icon | - |
| `overlay.backdrop` | `overlay.backdrop` | `overlay.backdrop` | BottomSheet/default/backdrop<br/>Modal/default/backdrop | - |
| `overlay.border` | `neutral.border.subtle` | `neutral.border.subtle` | BottomSheet/default/border<br/>Modal/default/border | - |
| `overlay.handle` | `neutral.border.strong` | `neutral.border.strong` | BottomSheet/default/handle | - |
| `overlay.modal.bg` | `neutral.surface.primary` | `neutral.surface.primary` | Modal/default/bg | - |
| `overlay.sheet.bg` | `neutral.surface.primary` | `neutral.surface.primary` | BottomSheet/default/bg | - |
| `surface.canvas` | `neutral.bg.canvas` | `neutral.bg.canvas` | - | --pv-bg-base |
| `surface.card` | `neutral.surface.primary` | `neutral.surface.primary` | Card/default/bg<br/>Checkbox/default/bg<br/>ListItem/default/bg<br/>Radio/default/bg<br/>Toast/default/bg | --pv-surface-primary |
| `surface.grouped` | `neutral.bg.grouped` | `neutral.bg.grouped` | - | --pv-bg-grouped |
| `surface.input` | `neutral.surface.secondary` | `neutral.surface.secondary` | Chip/default/bg<br/>Segmented/default/bg | --pv-surface-secondary |
| `surface.pressed` | `neutral.bg.grouped` | `neutral.bg.grouped` | Card/pressed/bg<br/>ListItem/pressed/bg<br/>NavBar/pressed/bg | - |
| `switch.thumb` | `neutral.text.inverse` | `neutral.text.inverse` | Switch/default/icon<br/>Switch/selected/icon | - |
| `switch.track.off` | `neutral.border.strong` | `neutral.border.strong` | Switch/default/bg | - |
| `switch.track.on` | `brand.primary.500` | `brand.primary.500` | Switch/selected/bg | - |
| `tag.default.bg` | `neutral.surface.secondary` | `neutral.surface.secondary` | Tag/default/bg | - |
| `tag.default.fg` | `neutral.text.secondary` | `neutral.text.secondary` | Tag/default/text | - |

## 治理提示

- 当前有 8 个 Role 未在 componentMatrix 中直接使用（通常用于预览映射或未来组件扩展）：
- `action.secondary.bg.default`、`action.secondary.border.default`、`action.secondary.fg.default`、`content.fg.tertiary`、`feedback.info.bg`、`input.placeholder`、`surface.canvas`、`surface.grouped`
- 这类 Role 不一定是问题，但建议在新组件接入时优先复用，避免新增同义 Role。

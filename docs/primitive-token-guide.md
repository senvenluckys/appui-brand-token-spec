# Primitive Token 用途对照（design）

## 使用原则

- Primitive 是原子色值层，只负责“颜色数值”，不直接绑定具体组件语义。
- 组件必须通过 `roles` 使用颜色，不直接引用 Primitive，避免业务页面颜色分叉。
- 同名 Primitive 在 `light/dark` 语义一致，仅数值随主题变化。
- 品牌主色 `#FF5A5F` 固定，AA 通过前提下优先调整前景色与语义映射。

## 全量对照表（30 个）

| Token | 分类 | 核心用途 | 典型 Role 映射 | 不建议直接用于 |
|---|---|---|---|---|
| `brand.primary.300` | Brand | 焦点高亮色（focus ring） | `action.primary.focus` `input.focus` | 大面积背景、正文文本 |
| `brand.primary.500` | Brand | 品牌主色基准 | `action.primary.bg.default` `switch.track.on` `badge.default.bg` | 普通正文文本、长列表底色 |
| `brand.primary.600` | Brand | 主按钮悬浮态背景 | `action.primary.bg.hover` | 默认态背景 |
| `brand.primary.700` | Brand | 主按钮按下态背景 | `action.primary.bg.pressed` | 文本色 |
| `brand.primary.800` | Brand | 高可读品牌前景（亮色优先） | `action.secondary.fg.default` `nav.tab.fg.active` | 主按钮背景 |
| `neutral.bg.canvas` | Neutral | 页面最外层画布背景 | `surface.canvas` | 卡片前景文本 |
| `neutral.bg.grouped` | Neutral | 分组区/按压表面背景 | `surface.grouped` `surface.pressed` | 主要卡片背景 |
| `neutral.surface.primary` | Neutral | 主表面（卡片/弹层/导航） | `surface.card` `overlay.modal.bg` `nav.bar.bg` | 弱化分割线 |
| `neutral.surface.secondary` | Neutral | 次表面（输入区/次容器） | `surface.input` `input.bg` `tag.default.bg` | 页面根背景 |
| `neutral.text.primary` | Neutral | 主文本色 | `content.fg.primary` `input.fg` | 按钮强调背景 |
| `neutral.text.secondary` | Neutral | 次级文本/图标 | `content.fg.secondary` `nav.bar.icon` | 标题文本 |
| `neutral.text.tertiary` | Neutral | 弱化文案/占位符 | `content.fg.tertiary` `input.placeholder` | 关键操作文案 |
| `neutral.text.inverse` | Neutral | 反色前景（亮底上图形） | `switch.thumb` | 常规文本 |
| `neutral.text.on-brand` | Neutral | 品牌底上的可读文本 | `action.primary.fg.*` `badge.default.fg` | 非品牌背景文本 |
| `neutral.border.subtle` | Neutral | 常规细边框 | `content.border.subtle` `input.border` `overlay.border` | 强调分割线 |
| `neutral.border.strong` | Neutral | 强边框/控件轨道 | `content.border.strong` `switch.track.off` | 普通卡片描边 |
| `state.disabled.bg` | State | 禁用背景 | `action.disabled.bg` | 普通状态底色 |
| `state.disabled.fg` | State | 禁用前景文本 | `action.disabled.fg` | 可点击文案 |
| `state.disabled.border` | State | 禁用边框 | `action.disabled.border` | 默认输入边框 |
| `state.selected.bg` | State | 选中背景底 | `action.selected.bg` | 错误/警告背景 |
| `state.selected.border` | State | 选中边框 | `action.selected.border` | 反馈语义边框 |
| `state.success.fg` | State | 成功语义前景 | `feedback.success.fg` `input.success` | 普通正文 |
| `state.success.bg` | State | 成功语义背景 | `feedback.success.bg` | 组件默认背景 |
| `state.warning.fg` | State | 警告语义前景 | `feedback.warning.fg` | 普通正文 |
| `state.warning.bg` | State | 警告语义背景 | `feedback.warning.bg` | 组件默认背景 |
| `state.error.fg` | State | 错误语义前景 | `feedback.error.fg` `input.error` | 普通正文 |
| `state.error.bg` | State | 错误语义背景 | `feedback.error.bg` | 组件默认背景 |
| `state.info.fg` | State | 信息语义前景 | `feedback.info.fg` | 普通正文 |
| `state.info.bg` | State | 信息语义背景 | `feedback.info.bg` | 组件默认背景 |
| `overlay.backdrop` | Overlay | 弹层遮罩层 | `overlay.backdrop` | 普通容器背景 |

## 设计与开发协作建议

- 设计稿标注颜色时，优先标注 `role`，仅在 Token 维护文档中展示 Primitive。
- 新增颜色先判断是否属于现有语义，再决定是否扩展 Primitive，避免“同义不同色”。
- 每次调整 Primitive 后必须执行：`node ./scripts/check-and-build.mjs`。

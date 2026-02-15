# design 颜色 Token Demo（重构版）

## 定位

- 基于 `newdoc` 的重构与视觉优化版本
- 保持品牌主色 `#FF5A5F` 与 AA（普通文本 >= 4.5:1）策略
- 强化信息层级、表格可读性、调色板交互可用性

## 目录结构

- `index.html`：页面骨架与语义结构
- `styles/main.css`：统一样式（布局 / 组件 / 调色板）
- `scripts/app/main.js`：模块化入口（开发态）
- `scripts/app/constants.js`：常量与命名色卡配置
- `scripts/app/token-engine.js`：颜色算法与 AA 校验
- `scripts/app/renderer.js`：渲染层
- `scripts/app/palette.js`：调色板控制器
- `scripts/app/events.js`：事件绑定层
- `scripts/app/runtime.bundle.js`：无模块依赖运行时（双击直开使用）
- `scripts/build-embedded-token.mjs`：将 JSON 同步为内嵌 token 文件
- `scripts/build-runtime-bundle.mjs`：将模块源码打包为 `runtime.bundle.js`
- `scripts/check-and-build.mjs`：一键执行校验与构建（推荐）
- `docs/primitive-token-guide.md`：Primitive token 用途与禁用场景对照
- `docs/role-token-guide.md`：Role token 语义与组件状态映射对照
- `docs/role-token-quickstart.md`：Role token 高频速查与组件选型模板
- `tokens/brand-aa-token-system.json`：token 单一真值来源
- `tokens/brand-aa-token-system.embedded.js`：由 JSON 生成，支持本地直开
- `vendor/chroma.min.js`：本地 chroma.js

## 重构点

- 拆出 `constants.js`，避免主脚本硬编码常量
- 调色板新增键盘焦点约束（Tab 循环）与关闭后焦点回退
- 顶部栏、规范区卡片、表格、调色板进行视觉层级优化
- 命名色卡保持多行满铺，不使用内层滚动
- `storageKey` 改为 `design-*` 前缀，避免与 `newdoc` 互相污染
- 新增 `runtime.bundle.js`，解决 `file://` 下 ES Module 受限导致的双击不可用问题
- 预览区新增尺寸切换：支持常见机型预设 + 自定义宽高，实时更新并持久化

## 运行方式

可直接双击 `index.html` 打开（优先使用 `embedded` token 数据）。

若修改了 `tokens/brand-aa-token-system.json`，执行：

```bash
cd design
node ./scripts/build-embedded-token.mjs
```

若修改了 `scripts/app/*.js` 模块源码，执行：

```bash
cd design
node ./scripts/build-runtime-bundle.mjs
```

## Token 校验与提交流程

token 变更建议固定执行以下顺序：

```bash
cd design
node ./scripts/check-and-build.mjs
```

- `check-and-build.mjs`：按顺序执行 `validate-token.mjs`、`build-embedded-token.mjs`、`build-runtime-bundle.mjs`
- 约定：校验失败禁止提交，先修复再构建

可选：本地静态服务

```bash
cd design
python3 -m http.server 8080
```

访问：`http://127.0.0.1:8080`

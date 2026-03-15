# YYKM Configs

云影空蒙（YYKM）的 **远程推送配置页面**。
提供一个轻量的 Web UI，用于配置与管理远程推送参数。

---

## ✨ 特性

* 基于 **TailwindCSS** 的现代 UI
* 使用 **PostCSS** 构建样式
* 简单的 **国际化 (i18n)** 示例
* 无复杂框架，轻量易部署
* 支持本地开发与生产构建

---

## 📦 先决条件

在开始之前，请确保系统已安装：

* **Node.js** `v22+`（推荐）
* **pnpm**（或使用 `npm` / `yarn`）

---

## 🚀 安装依赖

在项目根目录执行：

```bash
pnpm install
```

---

## 🧪 开发模式

启动 **PostCSS 监听模式**。
当 `input.css` 发生变化时，会自动编译并输出到 `css/index.css`：

```bash
pnpm run dev
```

同时可以启动本地 HTTP 服务器预览页面：

```bash
pnpm run serve
```

然后在浏览器访问：

```
http://localhost:xxxx
```

---

## 🏗️ 生产构建

生成经过优化的生产环境 CSS：

```bash
pnpm run build
```

构建完成后，最终样式文件会输出到：

```
css/index.css
```

---

## 📁 项目结构

```
YYKM-configs
│
├─ index.html              示例页面
├─ input.css               Tailwind / 自定义样式入口
│
├─ css/
│  └─ index.css            构建输出样式
│
├─ js/
│  ├─ configs-structure.js 配置结构示例
│  ├─ i18n.js              国际化加载逻辑
│  │
│  └─ i18n/
│     ├─ en-US.js          英文语言包
│     └─ zh-CN.js          中文语言包
│
├─ tailwind.config.js      Tailwind 配置
└─ postcss.config.js       PostCSS 配置
```

---

## 🌐 国际化 (i18n)

项目提供了一个简单的国际化示例：

```
js/i18n/
```

包含：

* `en-US.js` — 英文语言包
* `zh-CN.js` — 中文语言包
* `i18n.js` — 语言加载与切换逻辑

你可以参考该结构扩展更多语言。

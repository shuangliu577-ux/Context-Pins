# Context-Pins
一个隐私第一的 ChatGPT 上下文追踪工具。100% 客户端运行，零网络痕迹。
# 📌 Context Pins

<p align="center">
  <img src="https://img.shields.io/badge/Security-100%25%20Local-success?style=for-the-badge&logo=pre-commit&logoColor=white&color=22c55e" alt="Security client only">
  <img src="https://img.shields.io/badge/Platform-ChatGPT-blue?style=for-the-badge&logo=openai&logoColor=white&color=10a37f" alt="Platform ChatGPT">
  <img src="https://img.shields.io/badge/License-MIT-orange?style=for-the-badge" alt="License MIT">
  <img src="https://img.shields.io/badge/Dependencies-Zero-red?style=for-the-badge" alt="Dependencies Zero">
</p>

**Context Pins** 是一款专为 **ChatGPT** 深度办公用户（高级码农、独立研究员、信息套利者）打造的轻量级、毛玻璃美学浏览器扩展。

它核心解决一个痛点：在调教 AI 产生超长回答、复杂长代码时，信息极易被淹没。本插件让你能够**一键划词锁定任意关键上下文**，跨越刷新、无感精准追踪跳转。

---

## 🔒 终极黑客宣言：Privacy-First (隐私第一)

在如今的 AI 时代，我们每天都在把**公司的核心源码、未公开的项目商业企企划、甚至是极度私密的个人数据**喂给 ChatGPT。

然而，市面上几乎所有的划词高亮、AI 侧边栏插件，都在强迫你注册账号，并**偷偷地将你的划词、对话内容、浏览轨迹同步上传到它们的云端服务器**。在商业泄密风险面前，这种做法让人毛骨悚然。

> ### 🛑 我们选择砸碎这种潜在的泄密锁链：
> * **🚫 零网络 Footprint**：本插件源码中 **100% 严禁任何网络请求 API（全盘无 fetch / 无 ajax / 无 WebSocket）**。它不需要、也根本无法向外部传输哪怕 1 个字节的数据！
> * **📦 绝对本地沙盒**：所有的对话指纹、高亮路径、会话隔离数据，均通过本地引擎存储于用户个人电脑的 `chrome.storage.local` 浏览器安全保险箱内。
> * **🔑 0 账号登录**：没有注册验证，没有邮箱收集，没有内购陷阱。下载即用，真正的自由纯净。
> * **🛠️ 开放代码审计**：代码结构干净利落、无任何第三方臃肿依赖，任何极客程序员皆可随时审查 `content.js` 的每一行逻辑。

---

## 📊 降维打击：硬核竞品差异化横评

| 特性 / 维度 | ❌ 市面常见 AI 划词高亮插件 | 🟢 Context Pins (本插件) |
| :--- | :--- | :--- |
| **数据去向** | 强制同步上传至厂商云端数据库（隐私风险高） | **100% 锁死在本地浏览器沙盒（绝对安全）** |
| **网络开销** | 频繁在后台发送网络请求，监听用户行为 | **0 网络请求，断网甚至拔掉网线完美运行** |
| **账户依赖** | 必须注册/登录手机号或邮箱，存在营销打扰 | **0 登录，无任何个人信息收集门槛** |
| **广告与弹窗** | 频繁弹窗提示升级 Pro 付费版，极其臃肿 | **极致纯净，无任何打扰，专注思维留存** |
| **UI 融合美学** | 样式违和，强行破坏 AI 原生页面的整体感 | **自适应水晶毛玻璃舱门 UI，完美融为一体** |

---

## ✨ 旗舰级手感特权

* **💎 水晶毛玻璃美学**：自适应系统底层的暗色/亮色模式（Prefers-Color-Scheme），完美贴合 ChatGPT 官方现代化 UI 质感。
* **📐 自适应零贴边技术**：纵向 100% 贴壁滑动，并且精细为 Windows 系统原生拖拽滚动条预留了 12px “停机坪”，绝不阻挡鼠标原本的滚动和操控。
* **🧠 多会话严格隔离**：智能拦截 ChatGPT 的单页异步路由变更，切换 Recent 历史聊天时，卡片流自动洗牌提货，绝不产生多对话串味。
* **🚀 顺藤摸瓜精确定位**：针对 ChatGPT 异步加载生命周期开发了指纹路径正向匹配算法，点击卡片瞬间平滑滚至目标中央，并赋予霓虹边框黄金呼吸灯高亮。

---

## 🛠️ 30秒极简手动安装指南 (开发者解压导入)

由于本插件 100% 拒绝任何网络请求，为了给隐私洁癖患者提供绝对的信任保障，我们推荐直接通过源码以**开发者模式**本地解压导入：

1. 点击本仓库右上角 `Code` -> `Download ZIP` 下载本项目压缩包并解压。
2. 打开 Chrome 或 Edge 浏览器，在地址栏输入：
   * Edge 浏览器：`edge://extensions/`
   * Chrome 浏览器：`chrome://extensions/`
3. 强行勾选右上角的 **开发者模式 (Developer Mode)**。
4. 点击左上角的 **加载解压的扩展 (Load unpacked)**，选择你刚刚解压的整个 `Edge-AI-Pin` 扩展文件夹。
5. 成功合体后，回到你的 ChatGPT 对话页面，按下 **`Ctrl + F5` 强制重载网页**，即可开启绝对安全的丝滑上下文追踪之旅！

---

## 💡 黄金使用技巧

为了让多维特征检索的命中率与高亮范围达到 100% 的像素级精准，请遵循以下两个核心姿势：
1. **归档对话线**：建议优先划选并 📌 钉住你**自己提问的问题**，这能帮助你最快锁定关键的上下文。
2. **短词流控准则**：划选句子时，不需要框选超长段落，**只需框选少量核心关键词（10-20字）**，底层指纹引擎的匹配和追踪手感最为巅峰！

---

## ⚖️ 开源协议 (License)

本项目基于 **MIT** 协议完全开源。你可以自由分发、修改代码，但请保持“隐私第一、纯本地运行”的独立开发初心。

---
*Developed with ❤️ by a Privacy-First Independent Developer.*

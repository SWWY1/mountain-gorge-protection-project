# 山地生态保护项目

这是一个基于 Vue 3、Vite 和 Element Plus 的山地生态保护项目。项目集成了 Cesium 用于地理信息展示，并使用 Echarts 进行数据可视化。

## 主要功能

本项目旨在提供一个综合性的山地生态保护监控和管理平台，主要功能模块包括：

- **综合展示**：提供项目整体概览和关键指标的综合展示。
- **问题 2 专题**：针对“乱占、乱采、乱堆、乱建、乱排”等问题进行专题分析和展示。
- **问题 3 专题**：实时监测和展示水质、空气质量数据。
- **问题 4 专题**：提供森林问题 4 相关的监测、预警和管理功能。

## 技术栈

- **前端框架**：Vue 3
- **构建工具**：Vite
- **UI 组件库**：Element Plus
- **地理信息**：Cesium (通过 `vite-plugin-cesium` 集成)
- **数据可视化**：Echarts
- **动画库**：GSAP
- **时间处理**：Moment.js
- **地理空间分析**：@turf/turf

## 安装与运行

1. **克隆项目**：

   ```bash
   git clone <项目仓库地址>
   cd mountain-gorge-protection-project
   ```

2. **安装依赖**：

   ```bash
   pnpm install
   # 或者 npm install
   # 或者 yarn install
   ```

3. **运行开发服务器**：

   ```bash
   pnpm dev
   # 或者 npm run dev
   # 或者 yarn dev
   ```

   项目将在 `http://localhost:5173` (或 Vite 提示的其他地址) 启动，并通过 `0.0.0.0` 允许外部访问。

4. **构建生产版本**：

   ```bash
   pnpm build
   # 或者 npm run build
   # 或者 yarn build
   ```

   构建后的文件将输出到 `dist` 目录。

5. **预览生产版本**：

   ```bash
   pnpm preview
   # 或者 npm run preview
   # 或者 yarn preview
   ```

## 项目结构

```
.gitignore
.vscode/
README.md
index.html
package-lock.json
package.json
pnpm-lock.yaml
public/
src/
├── App.vue
├── assets/
├── components/       # Vue 组件
├── const/            # 常量定义
├── main.js           # 应用入口文件
├── router/           # 路由配置
├── style.css         # 全局样式
└── views/            # 页面视图
vite.config.js
```

## 贡献

欢迎提交 Issue 或 Pull Request。

## 许可证

[根据您的项目选择合适的许可证，例如 MIT 或 Apache 2.0]

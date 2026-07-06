# Wenbo Cai Portfolio — UI Refresh

这是一个可直接修改的静态网站：

- 修改项目内容：`content.js`
- 修改页面结构和卡片渲染：`app.js`
- 修改排版、颜色和图片背景融合效果：`styles.css`
- 替换素材：`assets/` 内对应文件

## 图片与背景融合的处理

本版本不强制把所有图片裁成同一种比例：

- 实拍硬件照片使用 `cover` 填满画面，作为主视觉。
- CAD、FEA、流程图、截图使用 `contain`，放在低对比度的技术画布中，并在外侧保留呼吸空间。
- 图库中的图片与题注独立排版，题注始终位于图片下方，不会覆盖或压住图片。
- 深色机器人项目使用深色媒体画布，让黑色硬件照片与背景自然融合。

建议后续新图片命名后在 `content.js` 的 `hero` 或 `media` 列表中替换路径即可。

## 2026-07 UI contrast update

- `ROS2 GNSS/IMU Localization` 与 `Optimal Control of Thermal Mixing System` 的图表素材已提高亮度、对比度与锐度。
- 这两张深色图表在项目卡片中不再使用 `mix-blend-mode: multiply`，避免黑底和细线被页面背景冲淡。

## 2026-07 Parallel Wrist project

新增 `Two-DOF Parallel Wrist Mechanism` 项目：

- 内容在 `content.js` 的 `id: "parallel-wrist"`。
- 图片素材在 `assets/wrist/`。
- 技术报告在 `assets/reports/parallel-wrist-mechanism-report.pdf`。
- Case study 中包含外部视频演示链接和报告链接；项目依据报告中的 2-DOF mobility、SolidWorks Motion Jacobian 和 workspace-to-actuator mapping 整理。

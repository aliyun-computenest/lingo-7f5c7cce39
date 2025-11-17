# 智能营销活动管理平台

这是一个现代化、时尚的智能营销活动管理平台，包含文案生成、素材制作、效果预测等功能。平台采用React + TypeScript + TailwindCSS技术栈构建，具有响应式设计和流畅的动画效果。

## 项目结构

```
.
├── index.html                 # HTML入口文件
├── package.json               # 项目依赖和脚本配置
├── postcss.config.js          # PostCSS配置
├── tailwind.config.js         # TailwindCSS配置
├── tsconfig.json              # TypeScript配置
├── tsconfig.node.json         # Node.js TypeScript配置
├── vite.config.ts             # Vite配置
├── src/
│   ├── App.tsx                # 主应用组件
│   ├── index.css              # 全局样式
│   ├── main.tsx               # 应用入口
│   ├── mock.json              # 模拟数据
│   └── components/            # 组件目录
│       ├── Header/            # 头部导航组件
│       │   └── index.tsx
│       ├── HeroSection/       # 英雄区域组件
│       │   └── index.tsx
│       ├── FeatureCard/       # 功能卡片组件
│       │   └── index.tsx
│       ├── CampaignCard/      # 活动卡片组件
│       │   └── index.tsx
│       └── AnalyticsChart/    # 数据图表组件
│           └── index.tsx
└── README.md                  # 项目说明文档
```

## 功能特性

1. **智能文案生成**: 基于AI技术自动生成吸引人的广告文案
2. **素材智能制作**: 一键生成高质量视觉素材
3. **效果精准预测**: 基于大数据模型预测营销效果
4. **自动化投放**: 智能选择最优渠道和时段
5. **实时数据分析**: 可视化展示营销活动数据
6. **响应式设计**: 支持各种设备屏幕尺寸

## 安装与运行

1. 安装依赖:
```bash
pnpm install
```

2. 启动开发服务器:
```bash
pnpm run dev
```

3. 构建生产版本:
```bash
pnpm run build
```

## 技术栈

- React 18
- TypeScript
- TailwindCSS
- Framer Motion (动画效果)
- Recharts (数据可视化)
- Lucide React (图标)

## 设计亮点

- 渐变色彩主题 (蓝紫色调)
- 流畅的交互动画
- 现代化的卡片式布局
- 响应式网格系统
- 悬浮效果和过渡动画
- 数据可视化图表
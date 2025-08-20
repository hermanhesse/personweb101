# 🌟 个人作品集网站 - 项目结构说明

## 📁 项目架构

```
myai/
├── design-system/              # 🎨 设计系统
│   ├── components/             # UI 组件库
│   │   ├── Button.jsx         # 按钮组件
│   │   ├── Input.jsx          # 输入框组件
│   │   ├── Card.jsx           # 卡片组件
│   │   └── index.js
│   ├── tokens/                # 设计 Tokens
│   │   ├── colors.js          # 颜色系统
│   │   ├── spacing.js         # 间距系统
│   │   ├── typography.js      # 字体系统
│   │   └── index.js
│   ├── hooks/                 # UI Hooks
│   │   ├── useMediaQuery.js   # 响应式查询
│   │   └── index.js
│   └── index.js               # 设计系统总导出
│
└── src/
    ├── components/
    │   ├── portfolio/          # 🏠 个人网站组件
    │   │   ├── AvatarHero.jsx        # 01 - 头像英雄区
    │   │   ├── BioHeader.jsx         # 02 - 个人简介
    │   │   ├── SocialStrip.jsx       # 03 - 社媒链接条
    │   │   ├── ResumeTimeline.jsx    # 04 - 履历时间线
    │   │   ├── PortfolioGallery.jsx  # 05 - 作品集网格
    │   │   ├── ContactSection.jsx    # 06 - 联系表单
    │   │   ├── GlobalFooter.jsx      # 07 - 全局页脚
    │   │   └── index.js
    │   ├── PortfolioPage.jsx   # 📄 完整页面组合
    │   └── DesignSystemPreview.jsx   # 设计系统预览
    ├── App.jsx                 # ✨ 应用入口 (极简)
    ├── main.jsx
    └── index.css
```

## 🎯 设计原则

### 1. **极简风格**
- 遵循 TravelPerk 设计系统的品牌色 `#BEFF50`
- 简洁的排版和充足的留白
- 优雅的动画和交互效果

### 2. **组件化架构**
- 每个区块都是独立的 React 组件
- 可复用的设计系统组件
- 清晰的组件层次结构

### 3. **完美的文件组织**
```
portfolio/
├── AvatarHero.jsx      # 01 ▸ 头像区/背景图
├── BioHeader.jsx       # 02 ▸ 名称 + 一句话简介
├── SocialStrip.jsx     # 03 ▸ 社媒链接条
├── ResumeTimeline.jsx  # 04 ▸ 个人履历时间线
├── PortfolioGallery.jsx # 05 ▸ 作品集网格
├── ContactSection.jsx  # 06 ▸ 联系我表单
└── GlobalFooter.jsx    # 07 ▸ 页脚版权信息
```

### 4. **App.jsx 极为干净**
```jsx
import PortfolioPage from './components/PortfolioPage';

function App() {
  return <PortfolioPage />;
}

export default App;
```

## 🚀 技术栈

- **React 18** - 现代 React 特性
- **Vite** - 极速构建工具
- **TailwindCSS v4** - 原子化 CSS
- **Framer Motion** - 流畅动画
- **Phosphor React** - 高质量图标
- **Tailwind Variants** - 组件变体管理

## 🎨 设计特色

### 动画体验
- 页面滚动时的滑入动画
- 卡片悬停效果
- 按钮点击反馈
- 平滑的页面过渡

### 响应式设计
- 移动端优先
- 完美适配各种屏幕尺寸
- 灵活的网格布局

### 交互细节
- 社媒图标悬停旋转
- 项目卡片悬停显示操作按钮
- 表单实时验证
- 回到顶部动画按钮

## 📱 页面结构

1. **AvatarHero** - 全屏头像展示，带有状态指示器
2. **BioHeader** - 个人信息介绍，包含姓名和简介
3. **SocialStrip** - 社交媒体链接，支持多平台
4. **ResumeTimeline** - 工作经历时间线，区分工作/教育/实习
5. **PortfolioGallery** - 项目作品集，支持分类过滤
6. **ContactSection** - 联系表单和联系方式
7. **GlobalFooter** - 页脚信息，包含版权和备案

## 🔧 开发命令

```bash
# 开发环境
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

## ✅ 验收标准达成

- ✅ **极简风格** - 完美遵循设计系统
- ✅ **组件化思想** - 每个区块独立组件
- ✅ **优秀架构** - 清晰的文件结构
- ✅ **App.jsx 极简** - 仅 5 行代码
- ✅ **构建无误** - 成功通过构建测试

---

💡 **提示**: 这是一个完全基于自研设计系统构建的个人作品集网站，所有组件都遵循统一的设计规范，确保视觉一致性和用户体验。

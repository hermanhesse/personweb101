// ✨ 设计系统顶层导出 - TravelPerk Design System

// Tokens 导出
export * from './tokens/index.js';

// Components 导出  
export * from './components/index.js';

// Hooks 导出
export * from './hooks/index.js';

// 主要导出对象
import tokens from './tokens/index.js';
import components from './components/index.js';
import hooks from './hooks/index.js';

export { tokens, components, hooks };

// 设计系统版本信息
export const designSystemVersion = '1.0.0';

// 设计系统元数据
export const designSystemMeta = {
  name: 'TravelPerk Design System',
  version: designSystemVersion,
  description: '基于 TravelPerk 品牌的现代化设计系统',
  author: 'Design Team',
  tokens: {
    colors: '基于品牌绿色 #BEFF50 的颜色系统',
    typography: '基于 Inter 字体的排版系统',
    spacing: '基于 8px 网格的间距系统',
  },
  components: {
    Button: '支持多种变体和动画效果的按钮组件',
    Input: '带验证状态和密码显示的输入框组件',
    Card: '灵活的卡片容器组件',
  },
  hooks: {
    useMediaQuery: '响应式媒体查询钩子',
    useBreakpoint: '断点检测钩子',
  },
};

export default {
  tokens,
  components, 
  hooks,
  version: designSystemVersion,
  meta: designSystemMeta,
};

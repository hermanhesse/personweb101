// 📏 间距 Token - 基于 TravelPerk 设计系统

export const spacing = {
  // 基础间距单位 (8px)
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  '2xl': '40px',
  '3xl': '48px',
  '4xl': '60px',
  '5xl': '80px',

  // 组件特定间距
  component: {
    button: {
      paddingX: '16px',
      paddingY: '12px',
      gap: '8px',
    },
    card: {
      padding: '24px',
      gap: '16px',
    },
    input: {
      paddingX: '12px',
      paddingY: '8px',
    },
  },

  // 布局间距
  layout: {
    container: '1300px',
    viewport: '1920px',
    section: '80px',
    grid: '20px',
  },

  // 圆角
  radius: {
    xs: '4px',
    sm: '8px',
    md: '18px',
    lg: '20px',
    xl: '26px',
    '2xl': '32px',
    '3xl': '40px',
    full: '9999px',
  },
};

export default spacing;

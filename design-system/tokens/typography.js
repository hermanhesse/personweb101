// ✏️ 字体 Token - 基于 TravelPerk 设计系统

export const typography = {
  // 字体家族
  fontFamily: {
    main: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },

  // 字体权重
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },

  // 字体大小和行高
  fontSize: {
    xs: {
      size: '11px',
      lineHeight: '1.6',
    },
    sm: {
      size: '13px',
      lineHeight: '1.57',
    },
    base: {
      size: '15px',
      lineHeight: '1.56',
    },
    md: {
      size: '16px',
      lineHeight: '1.58',
    },
    lg: {
      size: '20px',
      lineHeight: '1.59',
    },
    xl: {
      size: '24px',
      lineHeight: '1.2',
    },
    '2xl': {
      size: '28px',
      lineHeight: '1.19',
    },
    '3xl': {
      size: '36px',
      lineHeight: '1.18',
    },
    '4xl': {
      size: '58px',
      lineHeight: '1.09',
    },
  },

  // 预设字体样式
  presets: {
    h1: {
      fontSize: '58px',
      fontWeight: '500',
      lineHeight: '1.09',
      letterSpacing: '-3.28%',
    },
    h2: {
      fontSize: '36px',
      fontWeight: '500',
      lineHeight: '1.18',
      letterSpacing: '-3.38%',
    },
    h3: {
      fontSize: '28px',
      fontWeight: '500',
      lineHeight: '1.19',
      letterSpacing: '-3.25%',
    },
    h4: {
      fontSize: '24px',
      fontWeight: '500',
      lineHeight: '1.2',
      letterSpacing: '-3.27%',
    },
    h5: {
      fontSize: '20px',
      fontWeight: '500',
      lineHeight: '1.61',
    },
    body: {
      fontSize: '15px',
      fontWeight: '400',
      lineHeight: '1.56',
    },
    bodyLarge: {
      fontSize: '16px',
      fontWeight: '400',
      lineHeight: '1.58',
    },
    caption: {
      fontSize: '13px',
      fontWeight: '400',
      lineHeight: '1.57',
    },
    button: {
      fontSize: '13px',
      fontWeight: '500',
      lineHeight: '1.57',
    },
  },
};

export default typography;

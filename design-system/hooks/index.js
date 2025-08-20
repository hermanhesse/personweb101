// 🎣 Hooks 统一导出

import {
  useMediaQuery,
  useBreakpoint,
  usePrefersDarkMode,
  usePrefersReducedMotion,
} from './useMediaQuery.js';

export {
  useMediaQuery,
  useBreakpoint,
  usePrefersDarkMode,
  usePrefersReducedMotion,
};

// 统一导出对象
export const hooks = {
  useMediaQuery,
  useBreakpoint,
  usePrefersDarkMode,
  usePrefersReducedMotion,
};

export default hooks;

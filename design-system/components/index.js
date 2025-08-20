// 🌟 UI 组件统一导出

import Button from './Button.jsx';
import Input from './Input.jsx';
import Card, { CardGrid } from './Card.jsx';

export { Button, Input, Card, CardGrid };

// 统一导出对象
export const components = {
  Button,
  Input,
  Card,
  CardGrid,
};

export default components;

import React from 'react';
import { motion } from 'framer-motion';
import { tv } from 'tailwind-variants';

// 卡片变体配置
const cardVariants = tv({
  base: [
    'bg-white border transition-all duration-200',
    'overflow-hidden',
  ],
  variants: {
    variant: {
      default: [
        'border-[#E5E7EB]',
        'hover:border-[#111827] hover:shadow-sm',
      ],
      elevated: [
        'border-transparent shadow-sm',
        'hover:shadow-md',
      ],
      outlined: [
        'border-[#111827]',
        'hover:shadow-sm',
      ],
      accent: [
        'border-[#3B82F6] bg-[#F9FAFB]',
        'hover:bg-white hover:shadow-sm',
      ],
    },
    size: {
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
    },
    rounded: {
      sm: 'rounded-lg',
      md: 'rounded-xl',
      lg: 'rounded-2xl',
      xl: 'rounded-3xl',
    },
    interactive: {
      true: 'cursor-pointer',
      false: '',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
    rounded: 'lg',
    interactive: false,
  },
});

const cardHeaderVariants = tv({
  base: 'flex items-start justify-between mb-4',
});

const cardTitleVariants = tv({
  base: 'font-medium text-[#111827]',
  variants: {
    size: {
      sm: 'text-base',
      md: 'text-lg',
      lg: 'text-xl',
    },
  },
});

const cardContentVariants = tv({
  base: 'text-[#4B5563]',
  variants: {
    size: {
      sm: 'text-sm',
      md: 'text-base',
      lg: 'text-lg',
    },
  },
});

const cardFooterVariants = tv({
  base: 'flex items-center justify-between mt-4 pt-4 border-t border-[#F5F5EB]',
});

// 动画变体
const cardAnimationVariants = {
  rest: {
    scale: 1,
    y: 0,
  },
  hover: {
    scale: 1.02,
    y: -4,
  },
  tap: {
    scale: 0.98,
  },
};

const Card = ({
  children,
  title,
  subtitle,
  headerAction,
  footer,
  variant = 'default',
  size = 'md',
  rounded = 'lg',
  interactive = false,
  onClick,
  className,
  ...props
}) => {
  const hasHeader = title || subtitle || headerAction;

  return (
    <motion.div
      className={cardVariants({ variant, size, rounded, interactive, className })}
      variants={interactive ? cardAnimationVariants : {}}
      initial="rest"
      whileHover={interactive ? "hover" : "rest"}
      whileTap={interactive ? "tap" : "rest"}
      onClick={onClick}
      {...props}
    >
      {/* 卡片头部 */}
      {hasHeader && (
        <div className={cardHeaderVariants()}>
          <div className="flex-1">
            {title && (
              <h3 className={cardTitleVariants({ size })}>
                {title}
              </h3>
            )}
            {subtitle && (
              <p className={cardContentVariants({ size: size === 'lg' ? 'md' : 'sm' })}>
                {subtitle}
              </p>
            )}
          </div>
          {headerAction && (
            <div className="flex-shrink-0 ml-4">
              {headerAction}
            </div>
          )}
        </div>
      )}

      {/* 卡片内容 */}
      <div className={cardContentVariants({ size })}>
        {children}
      </div>

      {/* 卡片底部 */}
      {footer && (
        <div className={cardFooterVariants()}>
          {footer}
        </div>
      )}
    </motion.div>
  );
};

// 卡片组合组件
export const CardGrid = ({ children, columns = 3, gap = 'md', className = '' }) => {
  const gridClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  const gapClasses = {
    sm: 'gap-4',
    md: 'gap-6',
    lg: 'gap-8',
  };

  return (
    <div className={`grid ${gridClasses[columns]} ${gapClasses[gap]} ${className}`}>
      {children}
    </div>
  );
};

export default Card;

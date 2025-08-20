import React from 'react';
import { motion } from 'framer-motion';
import { tv } from 'tailwind-variants';
import { CaretRight } from 'phosphor-react';

// 按钮变体配置
const buttonVariants = tv({
  base: [
    'inline-flex items-center justify-center gap-2',
    'font-medium transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed',
  ],
  variants: {
    variant: {
      primary: [
        'bg-[#3B82F6] text-white border border-[#3B82F6]',
        'hover:bg-[#1D4ED8] hover:border-[#1D4ED8]',
        'focus:ring-[#3B82F6]/50',
      ],
      secondary: [
        'bg-white text-[#111827] border border-[#111827]',
        'hover:bg-[#F9FAFB]',
        'focus:ring-[#111827]/20',
      ],
      outline: [
        'bg-transparent text-[#111827] border border-[#E5E7EB]',
        'hover:bg-[#F9FAFB] hover:border-[#111827]',
        'focus:ring-[#111827]/20',
      ],
      ghost: [
        'bg-transparent text-[#111827] border border-transparent',
        'hover:bg-[#F9FAFB]',
        'focus:ring-[#111827]/20',
      ],
    },
    size: {
      sm: 'px-3 py-2 text-sm rounded-lg h-8',
      md: 'px-4 py-3 text-sm rounded-xl h-10',
      lg: 'px-6 py-4 text-base rounded-2xl h-12',
      xl: 'px-8 py-5 text-lg rounded-3xl h-14',
    },
    fullWidth: {
      true: 'w-full',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
    fullWidth: false,
  },
});

// 图标动画变体
const iconVariants = {
  rest: { x: 0 },
  hover: { x: 4 },
};

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  showIcon = false,
  icon: CustomIcon,
  loading = false,
  disabled = false,
  onClick,
  className,
  ...props
}) => {
  return (
    <motion.button
      className={buttonVariants({ variant, size, fullWidth, className })}
      disabled={disabled || loading}
      onClick={onClick}
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
      initial="rest"
      animate="rest"
      {...props}
    >
      {loading ? (
        <motion.div
          className="h-4 w-4 border-2 border-current border-r-transparent rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
      ) : (
        <>
          {children}
          {(showIcon || CustomIcon) && (
            <motion.div variants={iconVariants}>
              {CustomIcon ? <CustomIcon size={16} /> : <CaretRight size={16} />}
            </motion.div>
          )}
        </>
      )}
    </motion.button>
  );
};

export default Button;

import React, { useState, forwardRef } from 'react';
import { motion } from 'framer-motion';
import { tv } from 'tailwind-variants';
import { Eye, EyeClosed, WarningCircle } from 'phosphor-react';

// 输入框变体配置
const inputVariants = tv({
  base: [
    'w-full px-3 py-2 border rounded-lg',
    'font-normal text-[#14140F] placeholder-[#6E6E64]',
    'transition-all duration-200',
    'focus:outline-none focus:ring-2',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-[#F5F5EB]',
  ],
  variants: {
    state: {
      default: [
        'border-[#E5E7EB] bg-white',
        'hover:border-[#111827]',
        'focus:border-[#3B82F6] focus:ring-[#3B82F6]/20',
      ],
      error: [
        'border-[#EF4444] bg-white',
        'focus:border-[#EF4444] focus:ring-[#EF4444]/20',
      ],
      success: [
        'border-[#10B981] bg-white',
        'focus:border-[#10B981] focus:ring-[#10B981]/20',
      ],
    },
    size: {
      sm: 'px-2 py-1.5 text-sm h-8',
      md: 'px-3 py-2 text-sm h-10',
      lg: 'px-4 py-3 text-base h-12',
    },
  },
  defaultVariants: {
    state: 'default',
    size: 'md',
  },
});

const labelVariants = tv({
  base: 'block text-sm font-medium mb-1.5',
  variants: {
    state: {
      default: 'text-[#111827]',
      error: 'text-[#EF4444]',
      success: 'text-[#10B981]',
    },
  },
});

const helperTextVariants = tv({
  base: 'mt-1.5 text-xs flex items-center gap-1',
  variants: {
    state: {
      default: 'text-[#4B5563]',
      error: 'text-red-600',
      success: 'text-green-600',
    },
  },
});

const Input = forwardRef(({
  label,
  helperText,
  error,
  success,
  type = 'text',
  size = 'md',
  placeholder,
  disabled = false,
  required = false,
  className,
  onChange,
  ...props
}, ref) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  // 确定当前状态
  const currentState = error ? 'error' : success ? 'success' : 'default';

  // 处理密码显示切换
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // 实际的输入类型
  const inputType = type === 'password' && showPassword ? 'text' : type;

  return (
    <div className="w-full">
      {/* 标签 */}
      {label && (
        <label className={labelVariants({ state: currentState })}>
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* 输入框容器 */}
      <div className="relative">
        <motion.input
          ref={ref}
          type={inputType}
          placeholder={placeholder}
          disabled={disabled}
          className={inputVariants({ state: currentState, size, className })}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={onChange}
          animate={{
            scale: isFocused ? 1.02 : 1,
          }}
          transition={{ duration: 0.2 }}
          {...props}
        />

        {/* 密码可见性切换按钮 */}
        {type === 'password' && (
          <button
            type="button"
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#6E6E64] hover:text-[#14140F] transition-colors"
            onClick={togglePasswordVisibility}
            tabIndex={-1}
          >
            {showPassword ? <EyeClosed size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>

      {/* 帮助文本或错误信息 */}
      {(helperText || error) && (
        <motion.div
          className={helperTextVariants({ state: currentState })}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {error && <WarningCircle size={14} />}
          <span>{error || helperText}</span>
        </motion.div>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;

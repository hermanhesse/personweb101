import React from 'react';
import { motion } from 'framer-motion';
import Iridescence from '../../effect/Iridescence';
import defaultAvatar from '../../assets/touxiang.png';

const AvatarHero = ({ 
  avatarSrc = defaultAvatar,
  alt = "hero"
}) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
      },
    },
  };

  // 移除传统背景图片，不再需要该变体

  const avatarVariants = {
    hidden: { scale: 0.8, opacity: 0, y: 20 },
    visible: {
      scale: 1,
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.section 
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Iridescence 背景层 */}
      <div className="absolute inset-0 z-0">
        <Iridescence
          color={[0.2, 0.4, 0.8]}
          mouseReact={true}
          amplitude={0.08}
          speed={0.6}
        />
        {/* 终端效果蒙版 - 更柔和的渐变 */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
      </div>

      {/* 背景图片已移除，统一使用 FaultyTerminal 作为背景 */}

      {/* 头像容器 */}
      <motion.div
        className="relative z-10 flex flex-col items-center"
        variants={avatarVariants}
      >
        {/* 头像图片 */}
        <div className="avatar-img relative mb-6">
          <motion.div
            className="relative w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48"
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src={avatarSrc}
              alt={alt}
              className="w-full h-full rounded-full object-cover border-4 border-white/80 shadow-xl shadow-black/10"
            />
            
            {/* 扫描线效果 - 更微妙的效果 */}
            <div className="absolute inset-0 rounded-full overflow-hidden">
              <motion.div
                className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-[#3B82F6]/70 to-transparent"
                animate={{
                  y: ['-100%', '200%'],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            </div>
          </motion.div>
        </div>

        {/* 状态指示器 - 更现代简约的设计 */}
        <motion.div
          className="flex items-center gap-3 px-4 py-2 bg-black/70 backdrop-blur-md rounded-xl border border-white/20 shadow-lg shadow-black/10"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <div className="flex items-center gap-2">
            <motion.div 
              className="w-2 h-2 bg-blue-400 rounded-full"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="text-sm font-mono text-blue-300 tracking-wider">
              ONLINE
            </span>
          </div>
          <span className="text-xs text-gray-400 font-mono">
            | Ready for new projects
          </span>
        </motion.div>

        {/* 终端命令提示 */}
        <motion.div
          className="mt-4 px-4 py-2 bg-black/60 backdrop-blur-sm rounded border border-white/20"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <div className="flex items-center gap-2 text-blue-200 font-mono text-sm">
            <span className="text-gray-400">$</span>
            <motion.span
              initial={{ width: 0 }}
              animate={{ width: 'auto' }}
              transition={{ delay: 2, duration: 1.5 }}
              className="overflow-hidden whitespace-nowrap"
            >
              whoami
            </motion.span>
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="w-2 h-4 bg-blue-300 inline-block"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* 终端风格向下滚动指示器 */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5, duration: 0.6 }}
      >
        <motion.div 
          className="w-8 h-12 border-2 border-white/60 rounded-full flex justify-center relative overflow-hidden"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.div 
            className="w-1 h-3 bg-blue-300 rounded-full mt-2"
            animate={{ 
              y: [0, 16, 0],
              opacity: [1, 0, 1] 
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          {/* 扫描线效果 */}
          <motion.div
            className="absolute w-full h-0.5 bg-white/40"
            animate={{ y: ['-100%', '150%'] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </motion.div>
        
        <div className="text-center mt-2">
          <span className="text-xs text-blue-200 font-mono tracking-wider">
            SCROLL_DOWN
          </span>
        </div>
      </motion.div>

      {/* 终端风格装饰元素 */}
      <div className="absolute top-4 left-4 z-10">
        <div className="flex items-center gap-2 px-3 py-1 bg-black/80 backdrop-blur-sm rounded border border-white/20">
          <div className="w-2 h-2 bg-red-500 rounded-full opacity-60" />
          <div className="w-2 h-2 bg-yellow-500 rounded-full opacity-60" />
          <div className="w-2 h-2 bg-blue-400 rounded-full" />
          <span className="text-xs text-blue-200 font-mono ml-2">terminal.exe</span>
        </div>
      </div>

      <div className="absolute top-4 right-4 z-10">
        <div className="px-3 py-1 bg-black/80 backdrop-blur-sm rounded border border-white/20">
          <span className="text-xs text-blue-200 font-mono">
            {new Date().toLocaleTimeString()}
          </span>
        </div>
      </div>
    </motion.section>
  );
};

export default AvatarHero;

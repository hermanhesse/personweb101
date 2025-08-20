import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Code } from 'phosphor-react';

const GlobalFooter = ({
  year = new Date().getFullYear(),
  name = "Herman",
  beianNumber = "京ICP备2025000000号",
  showBeian = true
}) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.footer 
      className="w-full py-12 px-4 bg-[#14140F] text-white"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="footer-meta text-center space-y-4">
          {/* 主要版权信息 */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row items-center justify-center gap-2 text-sm"
          >
            <span>© {year} {name}.</span>
            <span className="hidden md:inline text-[#6E6E64]">•</span>
            <div className="flex items-center gap-1">
              <span>Made with</span>
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              >
                <Heart size={16} className="text-red-500" />
              </motion.div>
              <span>and</span>
              <Code size={16} className="text-[#BEFF50]" />
              <span>in Beijing</span>
            </div>
          </motion.div>

          {/* 备案信息 */}
          {showBeian && (
            <motion.div
              variants={itemVariants}
              className="text-xs text-[#6E6E64]"
            >
              <a 
                href="https://beian.miit.gov.cn/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-[#3B82F6] transition-colors duration-300"
              >
                {beianNumber}
              </a>
            </motion.div>
          )}

          {/* 技术栈说明 */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-2 text-xs text-[#6E6E64] pt-4 border-t border-[#6E6E64]/20"
          >
            <span className="px-2 py-1 bg-[#6E6E64]/10 rounded-full">React</span>
            <span className="px-2 py-1 bg-[#6E6E64]/10 rounded-full">Vite</span>
            <span className="px-2 py-1 bg-[#6E6E64]/10 rounded-full">TailwindCSS</span>
            <span className="px-2 py-1 bg-[#6E6E64]/10 rounded-full">Framer Motion</span>
          </motion.div>

          {/* 回到顶部按钮 */}
          <motion.div
            variants={itemVariants}
            className="pt-6"
          >
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#3B82F6]/10 hover:bg-[#3B82F6]/20 border border-[#3B82F6]/30 hover:border-[#3B82F6] rounded-full text-[#3B82F6] transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{ y: [-2, 2, -2] }}
                transition={{ 
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                ↑
              </motion.div>
              <span className="text-sm">回到顶部</span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </motion.footer>
  );
};

export default GlobalFooter;

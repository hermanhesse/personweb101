import React from 'react';
import { motion } from 'framer-motion';

const BioHeader = ({
  displayName = "Herman",
  tagline = "全栈开发者 · 用代码创造美好体验",
  description = "专注于现代 Web 技术，热爱创造优雅的用户界面和高效的后端系统。5+ 年经验，服务过多家知名企业。"
}) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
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
    <motion.section 
      className="w-full py-20 px-4 bg-[#F9FAFB]"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* 主标题 */}
        <motion.h1 
          className="display-name text-4xl md:text-6xl font-medium text-[#111827] mb-6 leading-tight"
          variants={itemVariants}
        >
          {displayName}
        </motion.h1>

        {/* 副标题 */}
        <motion.p 
          className="tagline text-xl md:text-2xl text-[#4B5563] mb-8 font-normal"
          variants={itemVariants}
        >
          {tagline}
        </motion.p>

        {/* 详细描述 */}
        <motion.div
          className="max-w-2xl mx-auto"
          variants={itemVariants}
        >
          <p className="text-lg text-[#4B5563] leading-relaxed">
            {description}
          </p>
        </motion.div>

        {/* 装饰性分隔线 */}
        <motion.div
          className="flex justify-center mt-12"
          variants={itemVariants}
        >
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent rounded-full" />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default BioHeader;

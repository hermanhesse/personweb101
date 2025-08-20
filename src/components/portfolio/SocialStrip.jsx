import React from 'react';
import { motion } from 'framer-motion';
import { GithubLogo, TwitterLogo, LinkedinLogo, InstagramLogo, Envelope, Globe } from 'phosphor-react';

const SocialStrip = ({
  socialLinks = [
    { platform: 'GitHub', url: 'https://github.com', icon: GithubLogo },
    { platform: 'Twitter', url: 'https://twitter.com', icon: TwitterLogo },
    { platform: 'LinkedIn', url: 'https://linkedin.com', icon: LinkedinLogo },
    { platform: 'Instagram', url: 'https://instagram.com', icon: InstagramLogo },
    { platform: 'Email', url: 'mailto:hello@example.com', icon: Envelope },
    { platform: 'Website', url: 'https://example.com', icon: Globe },
  ]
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
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  const iconHoverVariants = {
    rest: { scale: 1, rotate: 0 },
    hover: { 
      scale: 1.2, 
      rotate: 5,
      transition: {
        duration: 0.3,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.section 
      className="w-full py-16 px-4 bg-white"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      <div className="max-w-2xl mx-auto">
        {/* 标题 */}
        <motion.h2 
          className="text-2xl font-medium text-[#111827] text-center mb-12"
          variants={itemVariants}
        >
          Let's Connect
        </motion.h2>

        {/* 社媒图标列表 */}
        <motion.ul 
          className="social-icons flex flex-wrap justify-center gap-6"
          variants={containerVariants}
        >
          {socialLinks.map((social, index) => {
            const IconComponent = social.icon;
            
            return (
              <motion.li
                key={social.platform}
                variants={itemVariants}
                className="group"
              >
                <motion.a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-14 h-14 bg-[#F3F4F6] hover:bg-[#3B82F6] border border-[#E5E7EB] hover:border-[#111827] rounded-xl transition-all duration-300 group"
                  variants={iconHoverVariants}
                  initial="rest"
                  whileHover="hover"
                  whileTap={{ scale: 0.95 }}
                  aria-label={`Visit my ${social.platform} profile`}
                >
                  <IconComponent 
                    size={24} 
                    className="text-[#4B5563] group-hover:text-white transition-colors duration-300" 
                  />
                </motion.a>
              </motion.li>
            );
          })}
        </motion.ul>

        {/* 分隔线 */}
        <motion.div
          className="flex justify-center mt-16"
          variants={itemVariants}
        >
          <div className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-[#919183] to-transparent" />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default SocialStrip;

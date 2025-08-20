import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../../../design-system';
import { Eye, Code, ArrowSquareOut, GithubLogo } from 'phosphor-react';

const PortfolioGallery = ({
  projects = [
    {
      id: 1,
      title: "TravelPerk 设计系统",
      category: "Design System",
      description: "基于 Figma 设计稿构建的现代化、可复用的 UI 组件库",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop",
      technologies: ["React", "TailwindCSS", "Framer Motion", "Vite"],
      demoUrl: "https://example.com/demo",
      sourceUrl: "https://github.com/example/project",
      featured: true
    },
    {
      id: 2,
      title: "AI 聊天应用",
      category: "Web App",
      description: "基于 GPT-4 的智能对话应用，支持多模态交互",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
      technologies: ["Next.js", "TypeScript", "OpenAI API", "Prisma"],
      demoUrl: "https://example.com/demo",
      sourceUrl: "https://github.com/example/project",
      featured: true
    },
    {
      id: 3,
      title: "电商管理后台",
      category: "Dashboard",
      description: "企业级电商管理系统，支持订单、商品、用户管理",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      technologies: ["Vue.js", "Element Plus", "Node.js", "MySQL"],
      demoUrl: "https://example.com/demo",
      sourceUrl: "https://github.com/example/project",
      featured: false
    },
    {
      id: 4,
      title: "实时协作工具",
      category: "Web App",
      description: "团队实时协作白板工具，支持多人同时编辑",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop",
      technologies: ["React", "Socket.io", "Canvas API", "Express"],
      demoUrl: "https://example.com/demo",
      sourceUrl: "https://github.com/example/project",
      featured: false
    },
    {
      id: 5,
      title: "移动端 UI 组件库",
      category: "Mobile",
      description: "轻量级移动端 UI 组件库，支持 React Native",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
      technologies: ["React Native", "TypeScript", "Expo", "Styled Components"],
      demoUrl: "https://example.com/demo",
      sourceUrl: "https://github.com/example/project",
      featured: false
    },
    {
      id: 6,
      title: "数据可视化平台",
      category: "Dashboard",
      description: "企业数据可视化分析平台，支持多种图表类型",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      technologies: ["D3.js", "React", "Python", "FastAPI"],
      demoUrl: "https://example.com/demo",
      sourceUrl: "https://github.com/example/project",
      featured: false
    }
  ]
}) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [hoveredProject, setHoveredProject] = useState(null);

  // 获取所有分类
  const categories = ['All', ...new Set(projects.map(project => project.category))];

  // 过滤项目
  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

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

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <motion.section 
      className="w-full py-20 px-4 bg-white"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="max-w-7xl mx-auto">
        {/* 标题 */}
        <motion.h2 
          className="text-3xl md:text-4xl font-medium text-[#14140F] text-center mb-8"
          variants={itemVariants}
        >
          Featured Projects
        </motion.h2>

        <motion.p 
          className="text-lg text-[#6E6E64] text-center mb-12 max-w-2xl mx-auto"
          variants={itemVariants}
        >
          精选项目展示，涵盖前端开发、全栈应用、移动端和数据可视化等领域
        </motion.p>

        {/* 分类过滤器 */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-12"
          variants={itemVariants}
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-[#BEFF50] text-[#14140F] border border-[#14140F]'
                  : 'bg-[#F5F5EB] text-[#6E6E64] border border-[#919183] hover:bg-[#BEFF50]/20'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* 项目网格 */}
        <motion.div 
          className="grid portfolio-card grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="group"
                onHoverStart={() => setHoveredProject(project.id)}
                onHoverEnd={() => setHoveredProject(null)}
              >
                <Card
                  variant="elevated"
                  size="sm"
                  rounded="xl"
                  className="overflow-hidden h-full hover:shadow-xl transition-all duration-500"
                >
                  {/* 项目图片 */}
                  <div className="relative overflow-hidden rounded-t-xl mb-4 -mx-4 -mt-4">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    />
                    
                    {/* 特色标签 */}
                    {project.featured && (
                      <div className="absolute top-3 left-3 px-2 py-1 bg-[#3B82F6] text-white text-xs font-medium rounded-full">
                        Featured
                      </div>
                    )}

                    {/* 悬停覆盖层 */}
                    <AnimatePresence>
                      {hoveredProject === project.id && (
                        <motion.div
                          className="absolute inset-0 bg-black/60 flex items-center justify-center gap-3"
                          variants={overlayVariants}
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                        >
                          <motion.a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Eye size={20} className="text-white" />
                          </motion.a>
                          
                          <motion.a
                            href={project.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <GithubLogo size={20} className="text-white" />
                          </motion.a>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* 项目信息 */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#BEFF50] bg-[#BEFF50]/10 px-2 py-1 rounded-full">
                        {project.category}
                      </span>
                      <motion.a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        whileHover={{ scale: 1.1 }}
                      >
                        <ArrowSquareOut size={18} className="text-[#6E6E64] hover:text-[#14140F]" />
                      </motion.a>
                    </div>

                    <h3 className="text-lg font-medium text-[#111827] group-hover:text-[#3B82F6] transition-colors duration-300">
                      {project.title}
                    </h3>

                    <p className="text-sm text-[#4B5563] leading-relaxed">
                      {project.description}
                    </p>

                    {/* 技术标签 */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.technologies.slice(0, 3).map((tech, index) => (
                        <span
                          key={index}
                          className="text-xs font-medium bg-[#F5F5EB] text-[#6E6E64] px-2 py-1 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="text-xs font-medium bg-[#F5F5EB] text-[#6E6E64] px-2 py-1 rounded-full">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default PortfolioGallery;

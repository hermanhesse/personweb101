import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Briefcase } from 'phosphor-react';

const ResumeTimeline = ({
  experiences = [
    {
      id: 1,
      title: "高级前端开发工程师",
      company: "字节跳动",
      location: "北京",
      period: "2022.03 - 至今",
      type: "work",
      description: "负责抖音创作者平台的前端架构设计与开发，使用 React 18、TypeScript 构建高性能 Web 应用。优化页面加载速度提升 40%，服务千万级用户。",
      technologies: ["React", "TypeScript", "Next.js", "Tailwind CSS"]
    },
    {
      id: 2,
      title: "全栈开发工程师",
      company: "腾讯",
      location: "深圳",
      period: "2020.06 - 2022.02",
      type: "work",
      description: "参与微信小程序开发者工具的设计与实现，负责前后端开发。使用 Node.js 构建高并发 API 服务，支持百万级开发者使用。",
      technologies: ["Vue.js", "Node.js", "MongoDB", "Docker"]
    },
    {
      id: 3,
      title: "前端开发实习生",
      company: "阿里巴巴",
      location: "杭州",
      period: "2019.07 - 2020.05",
      type: "internship",
      description: "在淘宝前端团队实习，参与618大促活动页面开发，学习大型电商系统的前端架构设计与性能优化。",
      technologies: ["JavaScript", "CSS3", "Webpack", "React"]
    },
    {
      id: 4,
      title: "计算机科学与技术学士",
      company: "清华大学",
      location: "北京",
      period: "2016.09 - 2020.06",
      type: "education",
      description: "主修计算机科学与技术，GPA 3.8/4.0。获得校级优秀毕业生、ACM程序设计竞赛二等奖。",
      technologies: ["算法与数据结构", "操作系统", "计算机网络", "数据库"]
    }
  ]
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'work':
        return <Briefcase size={20} className="text-[#BEFF50]" />;
      case 'internship':
        return <Briefcase size={20} className="text-blue-500" />;
      case 'education':
        return <Calendar size={20} className="text-purple-500" />;
      default:
        return <Briefcase size={20} className="text-[#6E6E64]" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'work':
        return 'border-[#3B82F6] bg-[#3B82F6]/10';
      case 'internship':
        return 'border-[#93C5FD] bg-[#93C5FD]/10';
      case 'education':
        return 'border-[#8B5CF6] bg-[#8B5CF6]/10';
      default:
        return 'border-[#9CA3AF] bg-[#F3F4F6]';
    }
  };

  return (
    <motion.section 
      className="w-full py-20 px-4 bg-[#F5F5EB]"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="max-w-4xl mx-auto">
        {/* 标题 */}
        <motion.h2 
          className="text-3xl md:text-4xl font-medium text-[#14140F] text-center mb-16"
          variants={itemVariants}
        >
          Experience & Education
        </motion.h2>

        {/* 时间线 */}
        <motion.ul 
          className="timeline relative"
          variants={containerVariants}
        >
          {/* 时间线主线 */}
          <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-[#919183]" />

          {experiences.map((experience, index) => (
            <motion.li
              key={experience.id}
              className={`timeline-item relative mb-12 ${
                index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto'
              }`}
              variants={itemVariants}
            >
              {/* 时间线圆点 */}
              <div className={`absolute w-4 h-4 rounded-full border-4 border-white ${getTypeColor(experience.type)} left-2 md:left-1/2 md:transform md:-translate-x-1/2 top-6 z-10`} />

              {/* 内容卡片 */}
              <motion.div
                className={`ml-12 md:ml-0 p-6 bg-white rounded-2xl shadow-sm border border-[#919183]/20 hover:shadow-md transition-all duration-300 ${
                  index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                }`}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                {/* 头部信息 */}
                <div className="flex items-start gap-3 mb-4">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-xl ${getTypeColor(experience.type)}`}>
                    {getTypeIcon(experience.type)}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-lg font-medium text-[#14140F] mb-1">
                      {experience.title}
                    </h3>
                    <p className="text-[#6E6E64] font-medium mb-2">
                      {experience.company}
                    </p>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-[#6E6E64]">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>{experience.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={14} />
                        <span>{experience.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 描述 */}
                <p className="text-[#6E6E64] leading-relaxed mb-4">
                  {experience.description}
                </p>

                {/* 技术标签 */}
                <div className="flex flex-wrap gap-2">
                  {experience.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 text-xs font-medium bg-[#F5F5EB] text-[#14140F] rounded-full border border-[#919183]/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </motion.section>
  );
};

export default ResumeTimeline;

import React from 'react';
import {
  AvatarHero,
  BioHeader,
  SocialStrip,
  ResumeTimeline,
  PortfolioGallery,
  ContactSection,
  GlobalFooter,
} from './portfolio';

const PortfolioPage = () => {
  // 个人信息配置
  const personalInfo = {
    displayName: "Herman",
    tagline: "全栈开发者 · 用代码创造美好体验",
    description: "专注于现代 Web 技术，热爱创造优雅的用户界面和高效的后端系统。5+ 年经验，服务过多家知名企业，擅长 React、Node.js 和云原生技术栈。",
    avatarSrc: "https://hermanhesse.github.io/img/psc.jpg",
    backgroundSrc: "",
    email: "hermanzv@foxmail.com",
    phone: "+86 1997 2014 216",
    location: "jiangxi, China",
    name: "Herman hesses"
  };

  return (
    <div className="min-h-screen">
      {/* 01 - 头像英雄区 */}
      <AvatarHero 
        avatarSrc={personalInfo.avatarSrc}
        backgroundSrc={personalInfo.backgroundSrc}
        alt={`${personalInfo.displayName}的头像`}
      />

      {/* 02 - 个人简介头部 */}
      <BioHeader 
        displayName={personalInfo.displayName}
        tagline={personalInfo.tagline}
        description={personalInfo.description}
      />

      {/* 03 - 社媒链接条 */}
      <SocialStrip />

      {/* 04 - 履历时间线 */}
      <ResumeTimeline />

      {/* 05 - 作品集网格 */}
      <PortfolioGallery />

      {/* 06 - 联系我部分 */}
      <ContactSection 
        email={personalInfo.email}
        phone={personalInfo.phone}
        location={personalInfo.location}
      />

      {/* 07 - 全局页脚 */}
      <GlobalFooter 
        name={personalInfo.name}
        showBeian={true}
      />
    </div>
  );
};

export default PortfolioPage;

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Button, 
  Input, 
  Card, 
  CardGrid,
  tokens,
  useBreakpoint,
} from '../../design-system';
import { 
  Heart, 
  ShareNetwork, 
  Download, 
  Star,
  Airplane,
  Calendar,
  MapPin,
} from 'phosphor-react';

const DesignSystemPreview = () => {
  const [inputValue, setInputValue] = useState('');
  const [passwordValue, setPasswordValue] = useState('');
  const [hasError, setHasError] = useState(false);
  const { isMobile, isTablet } = useBreakpoint();

  // 页面动画变体
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const sectionVariants = {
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
    <motion.div
      className="min-h-screen bg-[#FAFAF5] py-8 px-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* 标题部分 */}
        <motion.header 
          className="text-center space-y-4"
          variants={sectionVariants}
        >
          <h1 className="text-4xl md:text-6xl font-medium text-[#14140F] leading-tight">
            TravelPerk 设计系统
          </h1>
          <p className="text-lg text-[#6E6E64] max-w-2xl mx-auto leading-relaxed">
            基于 Figma 设计稿构建的现代化、可复用的 UI 组件库，
            采用 TailwindCSS、Framer Motion 和 React 技术栈。
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <Button variant="primary" size="lg" showIcon>
              开始使用
            </Button>
            <Button variant="secondary" size="lg" icon={Download}>
              下载代码
            </Button>
          </div>
        </motion.header>

        {/* 颜色系统展示 */}
        <motion.section variants={sectionVariants}>
          <h2 className="text-2xl font-medium text-[#14140F] mb-6">🎨 颜色系统</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {Object.entries(tokens.colors.neutral).map(([name, color]) => (
              <Card key={name} size="sm" className="text-center">
                <div 
                  className="w-full h-16 rounded-lg mb-3"
                  style={{ backgroundColor: color }}
                />
                <div>
                  <p className="font-medium text-sm">{name}</p>
                  <p className="text-xs text-[#6E6E64] font-mono">{color}</p>
                </div>
              </Card>
            ))}
          </div>
        </motion.section>

        {/* 按钮组件展示 */}
        <motion.section variants={sectionVariants}>
          <h2 className="text-2xl font-medium text-[#14140F] mb-6">🔘 按钮组件</h2>
          <Card className="space-y-6">
            <div>
              <h3 className="font-medium mb-4">按钮变体</h3>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
              </div>
            </div>
            
            <div>
              <h3 className="font-medium mb-4">按钮尺寸</h3>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
                <Button size="xl">Extra Large</Button>
              </div>
            </div>

            <div>
              <h3 className="font-medium mb-4">带图标按钮</h3>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" icon={Heart}>收藏</Button>
                <Button variant="secondary" icon={ShareNetwork}>分享</Button>
                <Button variant="outline" showIcon>了解更多</Button>
                <Button variant="primary" loading>加载中...</Button>
              </div>
            </div>
          </Card>
        </motion.section>

        {/* 输入框组件展示 */}
        <motion.section variants={sectionVariants}>
          <h2 className="text-2xl font-medium text-[#14140F] mb-6">📝 输入框组件</h2>
          <Card>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <Input
                  label="用户名"
                  placeholder="请输入用户名"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  required
                />
                
                <Input
                  label="密码"
                  type="password"
                  placeholder="请输入密码"
                  value={passwordValue}
                  onChange={(e) => setPasswordValue(e.target.value)}
                  helperText="密码至少 8 位字符"
                />
                
                <Input
                  label="邮箱地址"
                  type="email"
                  placeholder="your@email.com"
                  error={hasError ? "请输入有效的邮箱地址" : undefined}
                />
              </div>
              
              <div className="space-y-4">
                <Input
                  label="成功状态"
                  placeholder="验证通过"
                  success="邮箱地址有效"
                />
                
                <Input
                  label="禁用状态"
                  placeholder="此字段已禁用"
                  disabled
                />
                
                <div className="flex gap-2 mt-4">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setHasError(!hasError)}
                  >
                    切换错误状态
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </motion.section>

        {/* 卡片组件展示 */}
        <motion.section variants={sectionVariants}>
          <h2 className="text-2xl font-medium text-[#14140F] mb-6">🃏 卡片组件</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-medium mb-4">卡片变体</h3>
              <CardGrid columns={isMobile ? 1 : isTablet ? 2 : 4} gap="md">
                <Card variant="default" title="默认卡片" size="sm">
                  这是一个默认样式的卡片组件，适用于大多数场景。
                </Card>
                
                <Card variant="elevated" title="悬浮卡片" size="sm">
                  带有阴影效果的卡片，增强层次感。
                </Card>
                
                <Card variant="outlined" title="边框卡片" size="sm">
                  强调边框的卡片样式，突出重要内容。
                </Card>
                
                <Card variant="accent" title="强调卡片" size="sm">
                  使用品牌色的强调卡片。
                </Card>
              </CardGrid>
            </div>

            <div>
              <h3 className="font-medium mb-4">交互式卡片</h3>
              <CardGrid columns={isMobile ? 1 : 3} gap="lg">
                <Card
                  variant="elevated"
                  interactive
                  title="巴黎之旅"
                  subtitle="浪漫的法国首都"
                  headerAction={<Star size={24} className="text-yellow-500" />}
                  footer={
                    <>
                      <div className="flex items-center gap-2 text-sm text-[#6E6E64]">
                        <Calendar size={16} />
                        <span>5天4夜</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-[#6E6E64]">
                        <MapPin size={16} />
                        <span>法国</span>
                      </div>
                    </>
                  }
                >
                  <div className="space-y-3">
                    <p className="text-sm">
                      探索埃菲尔铁塔、卢浮宫和塞纳河沿岸的美丽风光。
                      体验法式浪漫，品尝地道美食。
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold text-[#14140F]">
                        ¥8,999
                      </span>
                      <Button size="sm" variant="primary" icon={Airplane}>
                        立即预订
                      </Button>
                    </div>
                  </div>
                </Card>

                <Card
                  variant="elevated"
                  interactive
                  title="东京之旅"
                  subtitle="现代与传统的完美融合"
                  headerAction={<Star size={24} className="text-yellow-500" />}
                  footer={
                    <>
                      <div className="flex items-center gap-2 text-sm text-[#6E6E64]">
                        <Calendar size={16} />
                        <span>6天5夜</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-[#6E6E64]">
                        <MapPin size={16} />
                        <span>日本</span>
                      </div>
                    </>
                  }
                >
                  <div className="space-y-3">
                    <p className="text-sm">
                      从传统寺庙到现代摩天大楼，体验东京的多元文化。
                      品尝正宗寿司和拉面。
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold text-[#14140F]">
                        ¥12,999
                      </span>
                      <Button size="sm" variant="primary" icon={Airplane}>
                        立即预订
                      </Button>
                    </div>
                  </div>
                </Card>

                <Card
                  variant="elevated"
                  interactive
                  title="伦敦之旅"
                  subtitle="充满历史韵味的英伦风情"
                  headerAction={<Star size={24} className="text-yellow-500" />}
                  footer={
                    <>
                      <div className="flex items-center gap-2 text-sm text-[#6E6E64]">
                        <Calendar size={16} />
                        <span>7天6夜</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-[#6E6E64]">
                        <MapPin size={16} />
                        <span>英国</span>
                      </div>
                    </>
                  }
                >
                  <div className="space-y-3">
                    <p className="text-sm">
                      探访大本钟、伦敦塔桥和白金汉宫。
                      体验英式下午茶文化。
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold text-[#14140F]">
                        ¥10,999
                      </span>
                      <Button size="sm" variant="primary" icon={Airplane}>
                        立即预订
                      </Button>
                    </div>
                  </div>
                </Card>
              </CardGrid>
            </div>
          </div>
        </motion.section>

        {/* 响应式展示 */}
        <motion.section variants={sectionVariants}>
          <h2 className="text-2xl font-medium text-[#14140F] mb-6">📱 响应式设计</h2>
          <Card>
            <div className="text-center space-y-4">
              <p className="text-[#6E6E64]">当前屏幕尺寸：</p>
              <div className="flex justify-center gap-4">
                <span className={`px-3 py-1 rounded-full text-sm ${isMobile ? 'bg-[#BEFF50] text-[#14140F]' : 'bg-[#F5F5EB] text-[#6E6E64]'}`}>
                  移动端
                </span>
                <span className={`px-3 py-1 rounded-full text-sm ${isTablet ? 'bg-[#BEFF50] text-[#14140F]' : 'bg-[#F5F5EB] text-[#6E6E64]'}`}>
                  平板
                </span>
                <span className={`px-3 py-1 rounded-full text-sm ${!isMobile && !isTablet ? 'bg-[#BEFF50] text-[#14140F]' : 'bg-[#F5F5EB] text-[#6E6E64]'}`}>
                  桌面端
                </span>
              </div>
            </div>
          </Card>
        </motion.section>

        {/* 页脚 */}
        <motion.footer 
          className="text-center py-8 text-[#6E6E64]"
          variants={sectionVariants}
        >
          <p>© 2025 TravelPerk Design System - 构建现代化旅行体验</p>
        </motion.footer>
      </div>
    </motion.div>
  );
};

export default DesignSystemPreview;

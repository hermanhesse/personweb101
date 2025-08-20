import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button, Input } from '../../../design-system';
import { PaperPlaneTilt, Envelope, Phone, MapPin } from 'phosphor-react';

const ContactSection = ({
  email = "hello@example.com",
  phone = "+86 138 0000 0000",
  location = "北京, 中国"
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // 模拟提交
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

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

  return (
    <motion.section 
      className="w-full py-20 px-4 bg-[#F9FAFB]"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="max-w-6xl mx-auto">
        {/* 标题 */}
        <motion.div 
          className="text-center mb-16"
          variants={itemVariants}
        >
          <h2 className="text-3xl md:text-4xl font-medium text-[#111827] mb-4">
            Let's Work Together
          </h2>
          <p className="text-lg text-[#4B5563] max-w-2xl mx-auto">
            有项目想法？想要合作？或者只是想聊聊技术？随时欢迎联系我。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* 联系信息 */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-medium text-[#111827] mb-8">联系方式</h3>
            
            <div className="space-y-6">
              {/* 邮箱 */}
              <motion.div 
                className="flex items-center gap-4 p-4 bg-white rounded-xl border border-[#E5E7EB] hover:border-[#3B82F6] transition-colors duration-300"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center justify-center w-12 h-12 bg-[#3B82F6]/10 rounded-xl">
                  <Envelope size={24} className="text-[#14140F]" />
                </div>
                <div>
                  <p className="text-sm text-[#6E6E64] mb-1">邮箱</p>
                  <a 
                    href={`mailto:${email}`}
                    className="text-[#14140F] font-medium hover:text-[#BEFF50] transition-colors"
                  >
                    {email}
                  </a>
                </div>
              </motion.div>

              {/* 电话 */}
              <motion.div 
                className="flex items-center gap-4 p-4 bg-white rounded-xl border border-[#919183]/20 hover:border-[#BEFF50] transition-colors duration-300"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center justify-center w-12 h-12 bg-[#BEFF50]/10 rounded-xl">
                  <Phone size={24} className="text-[#14140F]" />
                </div>
                <div>
                  <p className="text-sm text-[#6E6E64] mb-1">电话</p>
                  <a 
                    href={`tel:${phone}`}
                    className="text-[#14140F] font-medium hover:text-[#BEFF50] transition-colors"
                  >
                    {phone}
                  </a>
                </div>
              </motion.div>

              {/* 位置 */}
              <motion.div 
                className="flex items-center gap-4 p-4 bg-white rounded-xl border border-[#919183]/20 hover:border-[#BEFF50] transition-colors duration-300"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center justify-center w-12 h-12 bg-[#BEFF50]/10 rounded-xl">
                  <MapPin size={24} className="text-[#14140F]" />
                </div>
                <div>
                  <p className="text-sm text-[#6E6E64] mb-1">位置</p>
                  <p className="text-[#14140F] font-medium">{location}</p>
                </div>
              </motion.div>
            </div>

            {/* 快速联系按钮 */}
            <motion.div 
              className="mt-8"
              variants={itemVariants}
            >
              <Button
                variant="primary"
                size="lg"
                fullWidth
                icon={Envelope}
                onClick={() => window.location.href = `mailto:${email}`}
              >
                发送邮件
              </Button>
            </motion.div>
          </motion.div>

          {/* 联系表单 */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-medium text-[#14140F] mb-8">发送消息</h3>
            
            <motion.form 
              className="contact-form space-y-6"
              onSubmit={handleSubmit}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="姓名"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="您的姓名"
                  required
                />
                
                <Input
                  label="邮箱"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <Input
                label="主题"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="项目咨询、合作邀请等"
                required
              />

              <div>
                <label className="block text-sm font-medium text-[#14140F] mb-2">
                  消息 <span className="text-red-500">*</span>
                </label>
                <motion.textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="请详细描述您的需求或想法..."
                  rows={6}
                  className="w-full px-3 py-2 border border-[#919183] rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#BEFF50]/20 focus:border-[#BEFF50] transition-all duration-200"
                  required
                  whileFocus={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                />
              </div>

              {/* 提交状态 */}
              {submitStatus && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-lg ${
                    submitStatus === 'success' 
                      ? 'bg-green-50 text-green-700 border border-green-200'
                      : 'bg-red-50 text-red-700 border border-red-200'
                  }`}
                >
                  {submitStatus === 'success' 
                    ? '消息发送成功！我会尽快回复您。'
                    : '发送失败，请稍后重试或直接发送邮件。'
                  }
                </motion.div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                loading={isSubmitting}
                icon={PaperPlaneTilt}
                disabled={isSubmitting}
              >
                {isSubmitting ? '发送中...' : '发送消息'}
              </Button>
            </motion.form>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default ContactSection;

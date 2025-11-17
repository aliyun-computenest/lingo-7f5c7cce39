import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Sparkles, Target, TrendingUp } from 'lucide-react';

const HeroSection = () => {
  return (
    <div className="hero-gradient rounded-3xl p-8 md:p-12 mb-12 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mt-32 -mr-32"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full -mb-48 -ml-48"></div>
      
      <div className="relative z-10 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            智能驱动营销增长
          </h1>
          <p className="mt-4 text-xl text-white/90 max-w-2xl">
            一站式AI营销平台，助您轻松生成创意文案、制作精美素材、精准预测效果
          </p>
        </motion.div>
        
        <motion.div
          className="mt-8 flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <button className="btn-primary flex items-center">
            <Rocket className="mr-2" size={20} />
            立即体验
          </button>
          <button className="bg-white/20 backdrop-blur-sm text-white font-medium py-2 px-6 rounded-full hover:bg-white/30 transition-all duration-300">
            查看演示
          </button>
        </motion.div>
      </div>
      
      <motion.div 
        className="absolute right-0 bottom-0 hidden lg:block"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      >
        <div className="relative">
          <div className="w-64 h-64 rounded-full bg-white/10 absolute -top-10 -right-10 animate-pulse-slow"></div>
          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 w-40 h-40 flex flex-col items-center justify-center">
              <Sparkles className="text-yellow-300 mb-2" size={32} />
              <span className="font-semibold">智能文案</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 w-40 h-40 flex flex-col items-center justify-center -mt-10">
              <Target className="text-green-300 mb-2" size={32} />
              <span className="font-semibold">精准投放</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 w-40 h-40 flex flex-col items-center justify-center -mt-10">
              <TrendingUp className="text-blue-300 mb-2" size={32} />
              <span className="font-semibold">效果预测</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default HeroSection;
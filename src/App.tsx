import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeatureCard from './components/FeatureCard';
import CampaignCard from './components/CampaignCard';
import AnalyticsChart from './components/AnalyticsChart';
import { 
  PenTool, 
  Image, 
  BarChart3, 
  Zap, 
  Brain, 
  Globe,
  Users,
  MessageSquare,
  ShoppingCart
} from 'lucide-react';
import mockData from './mock.json';

function App() {
  const features = [
    {
      icon: PenTool,
      title: "智能文案生成",
      description: "基于AI技术自动生成吸引人的广告文案，支持多行业模板",
      color: "bg-blue-500"
    },
    {
      icon: Image,
      title: "素材智能制作",
      description: "一键生成高质量视觉素材，适配不同平台和尺寸需求",
      color: "bg-purple-500"
    },
    {
      icon: BarChart3,
      title: "效果精准预测",
      description: "基于大数据模型预测营销效果，优化投放策略",
      color: "bg-green-500"
    },
    {
      icon: Zap,
      title: "自动化投放",
      description: "智能选择最优渠道和时段，实现精准触达目标用户",
      color: "bg-yellow-500"
    }
  ];

  const stats = [
    { icon: Users, label: "服务客户", value: "500+" },
    { icon: Globe, label: "覆盖平台", value: "12" },
    { icon: ShoppingCart, label: "平均ROI提升", value: "3.2x" },
    { icon: Brain, label: "AI模型准确率", value: "92%" }
  ];

  return (
    <div className="min-h-screen gradient-bg">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <HeroSection />
        
        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 text-center shadow-md">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 text-primary-500 mb-4">
                <stat.icon size={24} />
              </div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
        
        {/* Features Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">一站式智能营销解决方案</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              集文案创作、素材设计、效果预测于一体，让您的营销活动更智能高效
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <FeatureCard 
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                color={feature.color}
              />
            ))}
          </div>
        </section>
        
        {/* Campaigns Section */}
        <section className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">我的营销活动</h2>
            <button className="btn-primary">创建新活动</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockData.campaigns.map(campaign => (
              <CampaignCard key={campaign.id} {...campaign} />
            ))}
          </div>
        </section>
        
        {/* Analytics Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">数据分析洞察</h2>
          <AnalyticsChart />
        </section>
        
        {/* CTA Section */}
        <section className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-3xl p-8 md:p-12 text-white text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">开启智能营销新时代</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            加入数千家企业的选择，让AI助力您的每一次营销决策
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-primary-600 font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg">
              免费试用14天
            </button>
            <button className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white/10 transition-all duration-300">
              预约演示
            </button>
          </div>
        </section>
      </main>
      
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center">
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500"></div>
                <span className="ml-2 text-xl font-bold">智营<span className="font-light">AI</span></span>
              </div>
              <p className="mt-4 text-gray-400">
                让每一次营销都更智能、更高效
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">产品功能</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">文案生成</a></li>
                <li><a href="#" className="hover:text-white">素材制作</a></li>
                <li><a href="#" className="hover:text-white">效果预测</a></li>
                <li><a href="#" className="hover:text-white">数据分析</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">资源中心</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">帮助文档</a></li>
                <li><a href="#" className="hover:text-white">案例研究</a></li>
                <li><a href="#" className="hover:text-white">博客文章</a></li>
                <li><a href="#" className="hover:text-white">API文档</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">联系我们</h3>
              <ul className="space-y-2 text-gray-400">
                <li>support@zhiyingai.com</li>
                <li>400-123-4567</li>
                <li>北京市朝阳区未来科技大厦</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2023 智营AI. 保留所有权利.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
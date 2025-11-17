import React from 'react';
import { Calendar, DollarSign, Eye, MousePointer, TrendingUp } from 'lucide-react';

interface CampaignCardProps {
  id: number;
  name: string;
  status: string;
  startDate: string;
  endDate: string;
  budget: number;
  spent: number;
  impressions: number;
  clicks: number;
  conversions: number;
  roi: number;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active': return 'bg-green-100 text-green-800';
    case 'completed': return 'bg-blue-100 text-blue-800';
    case 'planned': return 'bg-yellow-100 text-yellow-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const CampaignCard: React.FC<CampaignCardProps> = ({
  name,
  status,
  startDate,
  endDate,
  budget,
  spent,
  impressions,
  clicks,
  conversions,
  roi
}) => {
  const progress = Math.min(100, (spent / budget) * 100);
  
  return (
    <div className="card p-6">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-2 ${getStatusColor(status)}`}>
            {status === 'active' ? '进行中' : status === 'completed' ? '已完成' : '计划中'}
          </span>
        </div>
        <div className="flex space-x-2">
          <button className="text-gray-400 hover:text-gray-500">
            <Eye size={18} />
          </button>
          <button className="text-gray-400 hover:text-gray-500">
            <Calendar size={18} />
          </button>
        </div>
      </div>
      
      <div className="mt-4 flex items-center text-sm text-gray-500">
        <Calendar size={16} className="mr-1" />
        <span>{startDate} 至 {endDate}</span>
      </div>
      
      <div className="mt-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-500">预算使用</span>
          <span className="font-medium">¥{spent.toLocaleString()} / ¥{budget.toLocaleString()}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-primary-500 to-accent-500 h-2 rounded-full" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
      
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-50 text-blue-500 mx-auto mb-2">
            <MousePointer size={20} />
          </div>
          <div className="text-sm text-gray-500">点击量</div>
          <div className="font-semibold">{clicks.toLocaleString()}</div>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-50 text-green-500 mx-auto mb-2">
            <TrendingUp size={20} />
          </div>
          <div className="text-sm text-gray-500">转化率</div>
          <div className="font-semibold">{((conversions / clicks) * 100).toFixed(1)}%</div>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-50 text-purple-500 mx-auto mb-2">
            <DollarSign size={20} />
          </div>
          <div className="text-sm text-gray-500">ROI</div>
          <div className="font-semibold">{roi.toFixed(1)}</div>
        </div>
      </div>
    </div>
  );
};

export default CampaignCard;
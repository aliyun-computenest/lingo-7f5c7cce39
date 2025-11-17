import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';

const data = [
  { name: '周一', 访问量: 4000, 转化量: 2400 },
  { name: '周二', 访问量: 3000, 转化量: 1398 },
  { name: '周三', 访问量: 2000, 转化量: 1800 },
  { name: '周四', 访问量: 2780, 转化量: 3908 },
  { name: '周五', 访问量: 1890, 转化量: 4800 },
  { name: '周六', 访问量: 2390, 转化量: 3800 },
  { name: '周日', 访问量: 3490, 转化量: 4300 },
];

const performanceData = [
  { date: '1月', ROI: 2.1, 转化率: 3.2 },
  { date: '2月', ROI: 2.8, 转化率: 3.5 },
  { date: '3月', ROI: 3.2, 转化率: 4.1 },
  { date: '4月', ROI: 3.5, 转化率: 4.0 },
  { date: '5月', ROI: 3.1, 转化率: 3.8 },
  { date: '6月', ROI: 3.8, 转化率: 4.2 },
];

const AnalyticsChart = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">流量与转化</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="访问量" fill="#0ea5e9" />
            <Bar dataKey="转化量" fill="#8b5cf6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">绩效趋势</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="ROI" stroke="#0ea5e9" strokeWidth={2} activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="转化率" stroke="#ec4899" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnalyticsChart;
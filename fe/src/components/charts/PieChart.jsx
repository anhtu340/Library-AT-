import React from 'react';
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const PieChart = ({ data }) => {
  // Chuyển đổi data format cho Recharts
  const chartData = data.map((item, index) => ({
    name: item.label,
    value: item.value,
    color: item.color
  }));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-800">{data.name}</p>
          <p className="text-sm text-gray-600">
            Số lượng: <span className="font-semibold">{data.value}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-full flex flex-col justify-center">
      {/* Pie Chart */}
      <div className="w-full h-80 mb-8">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsPieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={140}
              paddingAngle={3}
              dataKey="value"
              stroke="white"
              strokeWidth={4}
              startAngle={90}
              endAngle={450}
            >
              {chartData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.color}
                  style={{
                    filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))'
                  }}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </RechartsPieChart>
        </ResponsiveContainer>
      </div>
      
      {/* Legend */}
      <div className="space-y-5">
        {chartData.map((item, index) => (
          <div key={index} className="flex items-center justify-center group hover:scale-105 transition-transform duration-200">
            <div 
              className="w-6 h-6 rounded-full mr-4 shadow-md group-hover:shadow-lg transition-shadow duration-200"
              style={{ backgroundColor: item.color }}
            ></div>
            <span className="text-lg text-gray-700 font-semibold group-hover:text-gray-900 transition-colors duration-200">
              {item.name}
            </span>
            <span className="ml-3 text-xl font-bold text-gray-800 group-hover:text-black transition-colors duration-200">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PieChart;
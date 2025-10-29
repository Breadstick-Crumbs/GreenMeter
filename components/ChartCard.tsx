import React from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const ChartCard: React.FC<ChartCardProps> = ({ 
  title, 
  children, 
  className = '' 
}) => {
  return (
    <div className={`bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-green-200 p-6 hover:shadow-2xl transition-all duration-300 ${className}`}>
      <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-2 rounded-lg mr-4">
          <span className="text-white text-lg">📊</span>
        </div>
        {title}
      </h3>
      <div className="h-80">
        {children}
      </div>
    </div>
  );
};

interface PieChartProps {
  data: Array<{
    name: string;
    value: number;
    category: string;
  }>;
}

const COLORS = [
  '#16a34a', '#22c55e', '#059669', '#047857', '#065f46',
  '#7c3aed', '#8b5cf6', '#a855f7', '#c084fc', '#d946ef'
];

export const EmissionPieChart: React.FC<PieChartProps> = ({ data }) => {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        No data to display
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart margin={{ top: 20, right: 20, bottom: 60, left: 20 }}>
        <Pie
          data={data}
          cx="50%"
          cy="45%"
          labelLine={false}
          label={false}
          outerRadius={60}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip 
          formatter={(value: number, name: string) => [
            `${value.toFixed(2)} tons CO₂e`, 
            name
          ]}
          contentStyle={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            fontSize: '14px'
          }}
        />
        <Legend 
          verticalAlign="bottom" 
          height={80}
          iconType="circle"
          wrapperStyle={{
            paddingTop: '20px',
            fontSize: '12px'
          }}
          formatter={(value, entry) => (
            <span style={{ 
              color: '#374151', 
              fontSize: '12px', 
              fontWeight: '500',
              marginLeft: '4px'
            }}>
              {value}
            </span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  );
};

interface ComparisonBarChartProps {
  baseline: number;
  optimized: number;
  data: Array<{
    name: string;
    value: number;
    category: string;
  }>;
  showComparison?: boolean;
}

export const ComparisonBarChart: React.FC<ComparisonBarChartProps> = ({ 
  baseline, 
  optimized, 
  data,
  showComparison = true
}) => {
  const chartData = data.map(item => ({
    category: item.name,
    baseline: (item.value / baseline) * baseline,
    optimized: (item.value / baseline) * optimized,
  }));

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        No data to display
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="category" 
          angle={-45}
          textAnchor="end"
          height={80}
          fontSize={12}
        />
        <YAxis 
          label={{ value: 'Emissions (tons CO₂e)', angle: -90, position: 'insideLeft' }}
        />
        <Tooltip 
          formatter={(value: number, name: string) => [
            `${value.toFixed(2)} tons CO₂e`, 
            name === 'baseline' ? (showComparison ? 'Baseline' : 'Current') : 'Optimized'
          ]}
        />
        <Legend />
        <Bar dataKey="baseline" fill="#16a34a" name={showComparison ? "Baseline" : "Current Emissions"} />
        {showComparison && <Bar dataKey="optimized" fill="#22c55e" name="Optimized" />}
      </BarChart>
    </ResponsiveContainer>
  );
};

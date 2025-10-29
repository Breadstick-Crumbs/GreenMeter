import React from 'react';

interface MetricCardProps {
  title: string;
  value: number;
  unit?: string;
  subtitle?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: number;
  className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  unit = 'tons CO₂e',
  subtitle,
  trend,
  trendValue,
  className = ''
}) => {
  const getTrendColor = () => {
    switch (trend) {
      case 'down':
        return 'text-green-600';
      case 'up':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getTrendIcon = () => {
    switch (trend) {
      case 'down':
        return '📉';
      case 'up':
        return '📈';
      default:
        return '';
    }
  };

  return (
    <div className={`bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-green-200 p-6 hover:shadow-2xl transition-all duration-300 ${className}`}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-600 uppercase tracking-wide">
            {title}
          </h3>
          {trend && trendValue !== undefined && (
            <div className={`text-right ${getTrendColor()}`}>
              <div className="flex items-baseline text-lg font-bold">
                <span className="mr-1 text-xl">{getTrendIcon()}</span>
                <span className="text-lg whitespace-nowrap">{Math.abs(trendValue).toFixed(1)}%</span>
              </div>
              <div className="text-xs text-gray-500 font-medium">
                vs baseline
              </div>
            </div>
          )}
        </div>
        <div className="flex items-baseline">
          <span className="text-4xl font-black text-gray-900">
            {value.toFixed(2)}
          </span>
          <span className="text-sm font-bold text-gray-500 ml-3 bg-gray-100 px-2 py-1 rounded-lg">
            {unit}
          </span>
        </div>
        {subtitle && (
          <p className="text-sm text-gray-500 font-medium">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

interface ComparisonCardProps {
  baseline: number;
  optimized: number;
  className?: string;
}

export const ComparisonCard: React.FC<ComparisonCardProps> = ({
  baseline,
  optimized,
  className = ''
}) => {
  const reduction = baseline - optimized;
  const reductionPercentage = baseline > 0 ? (reduction / baseline) * 100 : 0;

  return (
    <div className={`bg-gradient-to-br from-green-50 via-emerald-50 to-green-100 rounded-2xl border-2 border-green-200 p-6 shadow-xl hover:shadow-2xl transition-all duration-300 ${className}`}>
      <div className="flex items-center mb-6">
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-3 rounded-xl mr-4">
          <span className="text-white text-2xl">🎯</span>
        </div>
        <h3 className="text-xl font-bold text-green-800">
          Optimization Results
        </h3>
      </div>
      <div className="space-y-6">
        <div className="flex justify-between items-center p-4 bg-white/60 rounded-xl">
          <span className="text-sm font-bold text-gray-700">Baseline Emissions:</span>
          <span className="font-black text-gray-900 text-lg">
            {baseline.toFixed(2)} tons CO₂e
          </span>
        </div>
        <div className="flex justify-between items-center p-4 bg-green-100/60 rounded-xl">
          <span className="text-sm font-bold text-gray-700">Optimized Emissions:</span>
          <span className="font-black text-green-700 text-lg">
            {optimized.toFixed(2)} tons CO₂e
          </span>
        </div>
        <div className="border-t-2 border-green-200 pt-6">
          <div className="flex justify-between items-center p-4 bg-gradient-to-r from-green-200 to-emerald-200 rounded-xl">
            <span className="text-sm font-bold text-gray-800">Total Reduction:</span>
            <div className="text-right">
              <div className="text-2xl font-black text-green-700">
                {reduction > 0 ? '-' : '+'}{Math.abs(reduction).toFixed(2)} tons CO₂e
              </div>
              <div className="text-sm font-bold text-green-600">
                ({reductionPercentage > 0 ? '' : '+'}{reductionPercentage.toFixed(1)}% {reductionPercentage > 0 ? 'reduction' : 'increase'})
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

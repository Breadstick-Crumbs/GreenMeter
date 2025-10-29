import React from 'react';

interface InputGroupProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const InputGroup: React.FC<InputGroupProps> = ({ 
  title, 
  children, 
  className = '' 
}) => {
  return (
    <div className={`bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-green-200 p-6 hover:shadow-2xl transition-all duration-300 ${className}`}>
      <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-2 rounded-lg mr-4">
          <span className="text-white text-lg">🚛</span>
        </div>
        {title}
      </h3>
      <div className="space-y-6">
        {children}
      </div>
    </div>
  );
};

interface SliderInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  description?: string;
}

export const SliderInput: React.FC<SliderInputProps> = ({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  unit = '%',
  description
}) => {
  return (
    <div className="space-y-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
      <div className="flex justify-between items-center">
        <label className="text-sm font-bold text-gray-800">
          {label}
        </label>
        <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-bold">
          {value}{unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
        style={{
          background: `linear-gradient(to right, #16a34a 0%, #16a34a ${((value - min) / (max - min)) * 100}%, #e5e7eb ${((value - min) / (max - min)) * 100}%, #e5e7eb 100%)`
        }}
      />
      {description && (
        <p className="text-xs text-gray-600 font-medium">{description}</p>
      )}
    </div>
  );
};

interface NumberInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  unit?: string;
  placeholder?: string;
  description?: string;
  min?: number;
}

export const NumberInput: React.FC<NumberInputProps> = ({
  label,
  value,
  onChange,
  unit = '',
  placeholder = '0',
  description,
  min = 0
}) => {
  return (
    <div className="space-y-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
      <label className="text-sm font-bold text-gray-800">
        {label}
      </label>
      <div className="relative">
        <input
          type="number"
          value={value || ''}
          onChange={(e) => onChange(Number(e.target.value) || 0)}
          placeholder={placeholder}
          min={min}
          className="w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 font-medium"
        />
        {unit && (
          <span className="absolute right-4 top-3 text-sm font-bold text-blue-600 bg-blue-100 px-2 py-1 rounded-lg">
            {unit}
          </span>
        )}
      </div>
      {description && (
        <p className="text-xs text-gray-600 font-medium">{description}</p>
      )}
    </div>
  );
};

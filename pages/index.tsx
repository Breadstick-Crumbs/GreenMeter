import React, { useState, useEffect } from 'react';
import { InputGroup, SliderInput, NumberInput } from '../components/InputGroup';
import { MetricCard, ComparisonCard } from '../components/MetricCard';
import { ChartCard, EmissionPieChart, ComparisonBarChart } from '../components/ChartCard';
import { EmissionData, resultsToChartData } from '../lib/calc';

interface CalculationResults {
  baseline: any;
  optimized: any;
  reductionPercentage: number;
  optimizationApplied: any;
}

export default function Home() {
  const [formData, setFormData] = useState<EmissionData>({
    // Transportation
    cars_km: 50000,
    ev_share: 20,
    km_reduction: 5,
    trucks_km: 30000,
    buses_km: 10000,
    forklifts_hr: 2000,
    plane_hr: 100,
    load_factor: 70,
    
    // Office Energy
    lighting_kWh: 50000,
    heating_kWh: 80000,
    cooling_kWh: 60000,
    computing_kWh: 40000,
    
    // Subcontractors
    subcontractor_tons: 50,
  });

  const [results, setResults] = useState<CalculationResults | null>(null);
  const [isOptimized, setIsOptimized] = useState(false);

  const handleInputChange = (field: keyof EmissionData, value: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateEmissions = async () => {
    try {
      const response = await fetch('/api/calculate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Calculation failed');
      }

      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error('Error calculating emissions:', error);
    }
  };

  const toggleOptimization = () => {
    setIsOptimized(!isOptimized);
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      calculateEmissions();
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [formData]);

  const currentResults = results ? (isOptimized ? results.optimized : results.baseline) : null;
  const chartData = currentResults ? resultsToChartData(currentResults) : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
      <header className="bg-white/80 backdrop-blur-sm shadow-lg border-b border-green-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="bg-gradient-to-r from-green-500 to-green-600 p-3 rounded-xl shadow-lg mr-4">
                <span className="text-3xl">🌱</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">
                  Green Meter
                </h1>
                <p className="text-gray-600 font-medium">
                  Carbon Emission Dashboard
                </p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <div className="bg-green-100 px-4 py-2 rounded-full">
                <span className="text-green-800 font-semibold text-sm">AI-Powered</span>
              </div>
              <div className="bg-blue-100 px-4 py-2 rounded-full">
                <span className="text-blue-800 font-semibold text-sm">Real-time</span>
              </div>
            </div>
          </div>
        </div>
      </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-green-200 p-6 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg mr-3">
                    <span className="text-white text-lg">🤖</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      AI Optimization Mode
                    </h3>
                    <p className="text-sm text-gray-600">
                      Apply intelligent optimization scenarios
                    </p>
                  </div>
                </div>
                <button
                  onClick={toggleOptimization}
                  className={`relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-300 ${
                    isOptimized ? 'bg-gradient-to-r from-green-500 to-green-600 shadow-lg' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-transform duration-300 ${
                      isOptimized ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              {isOptimized && results && (
                <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
                  <div className="flex items-center">
                    <span className="text-green-600 text-lg mr-2">✨</span>
                    <p className="text-sm text-green-800 font-medium">
                      <strong>Optimization Active:</strong> +20% EV Share, +10% Distance Reduction, +10% Load Factor
                    </p>
                  </div>
                </div>
              )}
            </div>

            <InputGroup title="Transportation">
              <NumberInput
                label="Cars Distance"
                value={formData.cars_km}
                onChange={(value) => handleInputChange('cars_km', value)}
                unit="km/year"
                description="Total distance traveled by cars annually"
              />
              <SliderInput
                label="EV Share"
                value={formData.ev_share}
                onChange={(value) => handleInputChange('ev_share', value)}
                description="Percentage of electric vehicles in fleet"
              />
              <SliderInput
                label="Distance Reduction"
                value={formData.km_reduction}
                onChange={(value) => handleInputChange('km_reduction', value)}
                description="Percentage reduction in total distance"
              />
              <NumberInput
                label="Trucks Distance"
                value={formData.trucks_km}
                onChange={(value) => handleInputChange('trucks_km', value)}
                unit="km/year"
                description="Total distance traveled by trucks annually"
              />
              <NumberInput
                label="Buses Distance"
                value={formData.buses_km}
                onChange={(value) => handleInputChange('buses_km', value)}
                unit="km/year"
                description="Total distance traveled by buses annually"
              />
              <NumberInput
                label="Forklifts Hours"
                value={formData.forklifts_hr}
                onChange={(value) => handleInputChange('forklifts_hr', value)}
                unit="hours/year"
                description="Total operating hours for forklifts"
              />
              <NumberInput
                label="Cargo Plane Hours"
                value={formData.plane_hr}
                onChange={(value) => handleInputChange('plane_hr', value)}
                unit="hours/year"
                description="Total flight hours for cargo planes"
              />
              <SliderInput
                label="Plane Load Factor"
                value={formData.load_factor}
                onChange={(value) => handleInputChange('load_factor', value)}
                description="Average load factor for cargo planes"
              />
            </InputGroup>

            <InputGroup title="Office Energy">
              <NumberInput
                label="Lighting"
                value={formData.lighting_kWh}
                onChange={(value) => handleInputChange('lighting_kWh', value)}
                unit="kWh/year"
                description="Annual electricity consumption for lighting"
              />
              <NumberInput
                label="Heating"
                value={formData.heating_kWh}
                onChange={(value) => handleInputChange('heating_kWh', value)}
                unit="kWh/year"
                description="Annual electricity consumption for heating"
              />
              <NumberInput
                label="Cooling"
                value={formData.cooling_kWh}
                onChange={(value) => handleInputChange('cooling_kWh', value)}
                unit="kWh/year"
                description="Annual electricity consumption for cooling"
              />
              <NumberInput
                label="Computing/IT"
                value={formData.computing_kWh}
                onChange={(value) => handleInputChange('computing_kWh', value)}
                unit="kWh/year"
                description="Annual electricity consumption for IT equipment"
              />
            </InputGroup>

            <InputGroup title="Subcontractors">
              <NumberInput
                label="Subcontractor Emissions"
                value={formData.subcontractor_tons}
                onChange={(value) => handleInputChange('subcontractor_tons', value)}
                unit="tons CO₂e"
                description="Direct emissions from subcontractors"
              />
            </InputGroup>

          </div>

          <div className="space-y-6">
            {results && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <MetricCard
                    title="Baseline Emissions"
                    value={results.baseline.total}
                    subtitle="Current operations"
                  />
                  <MetricCard
                    title="Optimized Emissions"
                    value={results.optimized.total}
                    subtitle="With AI optimization"
                    trend="down"
                    trendValue={results.reductionPercentage}
                  />
                </div>

                <ComparisonCard
                  baseline={results.baseline.total}
                  optimized={results.optimized.total}
                />
              </>
            )}

            {currentResults && (
              <>
                <ChartCard title="Emissions by Category">
                  <EmissionPieChart data={chartData} />
                </ChartCard>

                <ChartCard title={isOptimized ? "Baseline vs Optimized Comparison" : "Current Emissions Breakdown"}>
                  <ComparisonBarChart
                    baseline={results?.baseline.total || 0}
                    optimized={isOptimized ? (results?.optimized.total || 0) : (results?.baseline.total || 0)}
                    data={chartData}
                    showComparison={isOptimized}
                  />
                </ChartCard>
              </>
            )}

            {!results && (
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-green-200 p-12 text-center hover:shadow-2xl transition-all duration-300">
                <div className="bg-gradient-to-r from-green-100 to-emerald-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-4xl">📊</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Ready to Calculate
                </h3>
                <p className="text-gray-600 text-lg">
                  Enter your data above to see emission calculations and visualizations
                </p>
                <div className="mt-6 flex justify-center space-x-4">
                  <div className="bg-green-100 px-4 py-2 rounded-full">
                    <span className="text-green-800 text-sm font-medium">Real-time</span>
                  </div>
                  <div className="bg-blue-100 px-4 py-2 rounded-full">
                    <span className="text-blue-800 text-sm font-medium">Interactive</span>
                  </div>
                  <div className="bg-purple-100 px-4 py-2 rounded-full">
                    <span className="text-purple-800 text-sm font-medium">AI-Powered</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <footer className="bg-gradient-to-r from-green-600 to-green-700 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-white/20 p-2 rounded-lg mr-3">
                <span className="text-2xl">🏆</span>
              </div>
              <h3 className="text-xl font-bold">5th COE STEM AI Challenge 2025</h3>
            </div>
            <p className="text-green-100 text-lg">
              Built with ❤️ for sustainable logistics and carbon footprint reduction
            </p>
            <div className="mt-4 flex justify-center space-x-6 text-sm text-green-200">
              <span>🌱 Sustainable</span>
              <span>🤖 AI-Powered</span>
              <span>📊 Real-time</span>
              <span>🎯 Optimized</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

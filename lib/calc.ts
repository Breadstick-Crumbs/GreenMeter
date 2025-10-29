export interface EmissionData {
  // Transportation
  cars_km: number;
  ev_share: number;
  km_reduction: number;
  trucks_km: number;
  buses_km: number;
  forklifts_hr: number;
  plane_hr: number;
  load_factor: number;
  
  // Office Energy
  lighting_kWh: number;
  heating_kWh: number;
  cooling_kWh: number;
  computing_kWh: number;
  
  // Subcontractors
  subcontractor_tons: number;
}

export interface EmissionResults {
  cars: number;
  trucks: number;
  buses: number;
  forklifts: number;
  planes: number;
  lighting: number;
  heating: number;
  cooling: number;
  computing: number;
  subcontractors: number;
  total: number;
}

export interface OptimizationScenario {
  ev_share_increase: number;
  km_reduction_increase: number;
  load_factor_increase: number;
}

export function calculateEmissions(data: EmissionData): EmissionResults {
  const cars = (data.cars_km * 0.18 * (1 - data.ev_share/100) * (1 - data.km_reduction/100)) / 1000;
  const trucks = (data.trucks_km * 0.90) / 1000;
  const buses = (data.buses_km * 1.10) / 1000;
  const forklifts = (data.forklifts_hr * 4.0) / 1000;
  const planes = (data.plane_hr * 900 * (data.load_factor/100)) / 1000;
  
  const lighting = (data.lighting_kWh * 0.42) / 1000;
  const heating = (data.heating_kWh * 0.20) / 1000;
  const cooling = (data.cooling_kWh * 0.42) / 1000;
  const computing = (data.computing_kWh * 0.42) / 1000;
  
  const subcontractors = data.subcontractor_tons;
  
  const total = cars + trucks + buses + forklifts + planes + lighting + heating + cooling + computing + subcontractors;
  
  return {
    cars,
    trucks,
    buses,
    forklifts,
    planes,
    lighting,
    heating,
    cooling,
    computing,
    subcontractors,
    total
  };
}

export function applyOptimization(data: EmissionData, scenario: OptimizationScenario): EmissionData {
  return {
    ...data,
    ev_share: Math.min(100, data.ev_share + scenario.ev_share_increase),
    km_reduction: Math.min(100, data.km_reduction + scenario.km_reduction_increase),
    load_factor: Math.min(100, data.load_factor + scenario.load_factor_increase),
  };
}

export const DEFAULT_OPTIMIZATION: OptimizationScenario = {
  ev_share_increase: 20,
  km_reduction_increase: 10,
  load_factor_increase: 10,
};

export function getCategoryLabels() {
  return {
    cars: 'Cars',
    trucks: 'Trucks',
    buses: 'Buses',
    forklifts: 'Forklifts',
    planes: 'Cargo Planes',
    lighting: 'Lighting',
    heating: 'Heating',
    cooling: 'Cooling',
    computing: 'Computing/IT',
    subcontractors: 'Subcontractors',
  };
}

export function resultsToChartData(results: EmissionResults) {
  const labels = getCategoryLabels();
  return Object.entries(results)
    .filter(([key]) => key !== 'total')
    .map(([key, value]) => ({
      name: labels[key as keyof typeof labels],
      value: Math.round(value * 100) / 100, // Round to 2 decimal places
      category: key,
    }))
    .filter(item => item.value > 0); // Only show categories with emissions
}

import { NextApiRequest, NextApiResponse } from 'next';
import { calculateEmissions, applyOptimization, DEFAULT_OPTIMIZATION, EmissionData, EmissionResults } from '../../lib/calc';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const data: EmissionData = req.body;
    
    const requiredFields = [
      'cars_km', 'ev_share', 'km_reduction', 'trucks_km', 'buses_km',
      'forklifts_hr', 'plane_hr', 'load_factor', 'lighting_kWh',
      'heating_kWh', 'cooling_kWh', 'computing_kWh', 'subcontractor_tons'
    ];
    
    for (const field of requiredFields) {
      if (typeof data[field as keyof EmissionData] !== 'number') {
        return res.status(400).json({ 
          error: `Missing or invalid field: ${field}` 
        });
      }
    }

    const baselineResults = calculateEmissions(data);
    const optimizedData = applyOptimization(data, DEFAULT_OPTIMIZATION);
    const optimizedResults = calculateEmissions(optimizedData);
    
    const reductionPercentage = baselineResults.total > 0 
      ? ((baselineResults.total - optimizedResults.total) / baselineResults.total) * 100
      : 0;

    res.status(200).json({
      baseline: baselineResults,
      optimized: optimizedResults,
      reductionPercentage: Math.round(reductionPercentage * 100) / 100,
      optimizationApplied: {
        ev_share: optimizedData.ev_share,
        km_reduction: optimizedData.km_reduction,
        load_factor: optimizedData.load_factor,
      }
    });
  } catch (error) {
    console.error('Calculation error:', error);
    res.status(500).json({ 
      error: 'Internal server error' 
    });
  }
}

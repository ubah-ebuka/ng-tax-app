import { TaxInputs, TaxBreakdown, TaxBand, TaxCalculationResult } from '@/types/tax';

export function calculateTax(inputs: TaxInputs): TaxCalculationResult {
  const { grossSalary, rentStatus, annualRent = 0, nhfParticipation } = inputs;

  // Calculate statutory deductions
  const pension = grossSalary * 0.08;
  
  // Calculate NHF based on participation
  const nhf = nhfParticipation === 'yes' ? grossSalary * 0.025 : 0;
  
  // Calculate rent relief
  const rentRelief = rentStatus === 'rent' ? Math.min(annualRent * 0.2, 500000) : 0;
  
  // Calculate chargeable income
  const chargeableIncome = grossSalary - (pension + nhf + rentRelief);
  
  // Calculate tax using progressive bands
  const taxAmount = calculateProgressiveTax(chargeableIncome);
  
  // Calculate net salary
  const netSalary = grossSalary - (pension + nhf + taxAmount);
  
  // Get tax bands breakdown
  const taxBands = getTaxBandsBreakdown(chargeableIncome);

  const breakdown: TaxBreakdown = {
    grossIncome: grossSalary,
    pension,
    nhf,
    rentRelief,
    chargeableIncome,
    taxAmount,
    netSalary,
    taxBands,
  };

  // If user doesn't know NHF status, calculate both scenarios
  if (nhfParticipation === 'yes') {
    const withNHF = true;
    const withoutNHF = false;
    
    return {
      breakdown,
      withNHF,
      withoutNHF,
    };
  }

  return { breakdown };
}

function calculateProgressiveTax(chargeableIncome: number): number {
  const bands = [
    { limit: 800000, rate: 0 },
    { limit: 3000000, rate: 0.15 }, // 800,000 + 2,200,000
    { limit: 12000000, rate: 0.18 }, // 3,000,000 + 9,000,000
    { limit: 25000000, rate: 0.21 }, // 12,000,000 + 13,000,000
    { limit: 50000000, rate: 0.23 }, // 25,000,000 + 25,000,000
    { limit: Infinity, rate: 0.25 },
  ];

  let remainingIncome = chargeableIncome;
  let totalTax = 0;

  for (let i = 0; i < bands.length && remainingIncome > 0; i++) {
    const band = bands[i];
    const previousLimit = i === 0 ? 0 : bands[i - 1].limit;
    const bandWidth = band.limit - previousLimit;
    
    const taxableInBand = Math.min(remainingIncome, bandWidth);
    totalTax += taxableInBand * band.rate;
    remainingIncome -= taxableInBand;
  }

  return totalTax;
}

function getTaxBandsBreakdown(chargeableIncome: number): TaxBand[] {
  const bands = [
    { range: 'First ₦800,000', limit: 800000, rate: 0 },
    { range: 'Next ₦2,200,000', limit: 3000000, rate: 0.15 },
    { range: 'Next ₦9,000,000', limit: 12000000, rate: 0.18 },
    { range: 'Next ₦13,000,000', limit: 25000000, rate: 0.21 },
    { range: 'Next ₦25,000,000', limit: 50000000, rate: 0.23 },
    { range: 'Above ₦50,000,000', limit: Infinity, rate: 0.25 },
  ];

  let remainingIncome = chargeableIncome;
  const breakdown: TaxBand[] = [];

  for (let i = 0; i < bands.length && remainingIncome > 0; i++) {
    const band = bands[i];
    const previousLimit = i === 0 ? 0 : bands[i - 1].limit;
    const bandWidth = band.limit - previousLimit;
    
    const taxableInBand = Math.min(remainingIncome, bandWidth);
    const taxInBand = taxableInBand * band.rate;
    
    breakdown.push({
      range: band.range,
      rate: band.rate * 100,
      amount: taxInBand,
    });

    remainingIncome -= taxableInBand;
  }

  return breakdown;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
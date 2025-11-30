export interface TaxInputs {
  grossSalary: number;
  rentStatus: 'own' | 'rent' | '';
  annualRent?: number;
  nhfParticipation: 'yes' | 'no' | '';
}

export interface TaxBreakdown {
  grossIncome: number;
  pension: number;
  nhf: number;
  rentRelief: number;
  chargeableIncome: number;
  taxAmount: number;
  netSalary: number;
  taxBands: TaxBand[];
}

export interface TaxBand {
  range: string;
  rate: number;
  amount: number;
}

export interface TaxCalculationResult {
  breakdown: TaxBreakdown;
  withNHF?: boolean;
  withoutNHF?: boolean;
}
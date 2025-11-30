'use client'

import { useState } from 'react'
import { TaxInputs, TaxCalculationResult } from '@/types/tax'
import { calculateTax, formatCurrency } from '@/lib/tax-calculations'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import TaxBreakdown from './TaxBreakdown'

export default function TaxCalculator() {
  const [inputs, setInputs] = useState<TaxInputs>({
    grossSalary: 0,
    rentStatus: '',
    nhfParticipation: '',
  })
  const [result, setResult] = useState<TaxCalculationResult | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateInputs = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!inputs.grossSalary || inputs.grossSalary <= 0) {
      newErrors.grossSalary = 'Please enter a valid gross salary'
    }

    if (inputs.rentStatus == '') {
      newErrors.rentStatus = 'Please select rent status'
    }

    if (inputs.nhfParticipation == '') {
      newErrors.nhfParticipation = 'Please select NHF participation'
    }

    if (inputs.rentStatus === 'rent' && (!inputs.annualRent || inputs.annualRent <= 0)) {
      newErrors.annualRent = 'Please enter a valid annual rent amount'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleCalculate = () => {
    if (validateInputs()) {
      const calculation = calculateTax(inputs)
      setResult(calculation)
    }
  }

  const handleReset = () => {
    setInputs({
      grossSalary: 0,
      rentStatus: '',
      nhfParticipation: '',
    })
    setResult(null)
    setErrors({})
  }

  const handleInputChange = (field: keyof TaxInputs, value: string | number) => {
    setInputs(prev => ({
      ...prev,
      [field]: value
    }))
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }))
    }
  }

  return (
    <div className="space-y-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-xl">Tax Calculator</CardTitle>
          <CardDescription>
            Enter your details to calculate your tax under the Nigeria Tax Act 2025
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Gross Salary */}
          <div>
            <label htmlFor="grossSalary" className="block text-sm font-medium text-gray-700 mb-2">
              Gross Annual Salary (₦)
            </label>
            <Input
              id="grossSalary"
              type="number"
              placeholder="Enter your gross annual salary"
              value={inputs.grossSalary || ''}
              onChange={(e) => handleInputChange('grossSalary', Number(e.target.value))}
              className={errors.grossSalary ? 'border-red-500' : ''}
            />
            {errors.grossSalary && (
              <p className="text-red-500 text-sm mt-1">{errors.grossSalary}</p>
            )}
          </div>

          {/* Rent Status */}
          <div>
            <label htmlFor="rentStatus" className="block text-sm font-medium text-gray-700 mb-2">
              Do you own or rent your accommodation?
            </label>
            <Select
              id="rentStatus"
              value={inputs.rentStatus}
              onChange={(e) => handleInputChange('rentStatus', e.target.value as 'own' | 'rent' | '')}
            >
            <option value="">Select</option>
              <option value="own">I own my accommodation</option>
              <option value="rent">I pay rent</option>
            </Select>
            {errors.rentStatus && (
                <p className="text-red-500 text-sm mt-1">{errors.rentStatus}</p>
              )}
          </div>

          {/* Annual Rent (conditional) */}
          {inputs.rentStatus === 'rent' && (
            <div>
              <label htmlFor="annualRent" className="block text-sm font-medium text-gray-700 mb-2">
                Annual Rent Paid (₦)
              </label>
              <Input
                id="annualRent"
                type="number"
                placeholder="Enter your annual rent"
                value={inputs.annualRent || ''}
                onChange={(e) => handleInputChange('annualRent', Number(e.target.value))}
                className={errors.annualRent ? 'border-red-500' : ''}
              />
              {errors.annualRent && (
                <p className="text-red-500 text-sm mt-1">{errors.annualRent}</p>
              )}
            </div>
          )}

          {/* NHF Participation */}
          <div>
            <label htmlFor="nhfParticipation" className="block text-sm font-medium text-gray-700 mb-2">
              Do you participate in NHF (National Housing Fund)?
            </label>
            <Select
              id="nhfParticipation"
              value={inputs.nhfParticipation}
              onChange={(e) => handleInputChange('nhfParticipation', e.target.value as 'yes' | 'no' | '')}
            >
              <option value="">Select</option>
              <option value="yes">Yes, I participate</option>
              <option value="no">No, I don't participate</option>
            </Select>
            {errors.nhfParticipation && (
                <p className="text-red-500 text-sm mt-1">{errors.nhfParticipation}</p>
              )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <Button onClick={handleCalculate} className="flex-1">
              Calculate Tax
            </Button>
            <Button variant="outline" onClick={handleReset}>
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {result && (
        <TaxBreakdown result={result} />
      )}
    </div>
  )
}

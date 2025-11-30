'use client'

import { TaxCalculationResult } from '@/types/tax'
import { formatCurrency } from '@/lib/tax-calculations'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

interface TaxBreakdownProps {
  result: TaxCalculationResult
}

export default function TaxBreakdown({ result }: TaxBreakdownProps) {
  const { breakdown, withNHF, withoutNHF } = result

  const renderBreakdownTable = (data: typeof breakdown, title?: string) => (
    <Card className="w-full max-w-full overflow-hidden">
      <CardHeader>
        <CardTitle className="text-lg">
          {title || 'Tax Breakdown'}
        </CardTitle>
        <CardDescription>
          Detailed calculation of your tax obligations
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Summary */}
        <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 text-sm">Gross Income:</span>
              <span className="font-medium text-sm">{formatCurrency(data.grossIncome)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 text-sm">Pension (8%):</span>
              <span className="text-red-600 text-sm">-{formatCurrency(data.pension)}</span>
            </div>
            {data.nhf > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-600 text-sm">NHF (2.5%):</span>
                <span className="text-red-600 text-sm">-{formatCurrency(data.nhf)}</span>
              </div>
            )}
            {data.rentRelief > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-600 text-sm">Rent Relief:</span>
                <span className="text-green-600 text-sm">-{formatCurrency(data.rentRelief)}</span>
              </div>
            )}
            <div className="flex justify-between border-t pt-2">
              <span className="font-medium text-sm">Chargeable Income:</span>
              <span className="font-semibold text-sm">{formatCurrency(data.chargeableIncome)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 text-sm">Total Tax:</span>
              <span className="text-red-600 font-medium text-sm">{formatCurrency(data.taxAmount)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 text-sm">Total Deductions:</span>
              <span className="font-medium text-sm">
                {formatCurrency(data.pension + data.nhf + data.taxAmount)}
              </span>
            </div>
            <div className="flex justify-between border-t pt-2">
              <span className="font-medium">Net Salary:</span>
              <span className="text-green-600 font-bold">
                {formatCurrency(data.netSalary)}
              </span>
            </div>
            <div className="text-sm text-gray-500 mt-2">
              Monthly: {formatCurrency(data.netSalary / 12)}
            </div>
          </div>

        {/* Tax Bands */}
        {data.taxBands.length > 0 && (
          <div className="overflow-x-auto">
            <h4 className="font-medium text-gray-700 mb-3 text-sm">Tax Calculation by Bands</h4>
            <Table>
              <TableHeader>
                <TableRow>
              <TableHead className="text-xs min-w-[120px]">Income Band</TableHead>
              <TableHead className="text-xs min-w-[80px]">Tax Rate</TableHead>
              <TableHead className="text-xs text-right min-w-[100px]">Tax Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.taxBands.map((band, index) => (
                  <TableRow key={index}>
                <TableCell className="font-medium text-sm min-w-[120px]">{band.range}</TableCell>
                <TableCell className="text-sm min-w-[80px]">{band.rate}%</TableCell>
                <TableCell className="text-right text-sm min-w-[100px]">
                      {band.amount > 0 ? formatCurrency(band.amount) : '₦0'}
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow className="border-t font-semibold">
              <TableCell className="text-sm min-w-[120px]">Total Tax</TableCell>
              <TableCell className="min-w-[80px]"></TableCell>
              <TableCell className="text-right text-sm min-w-[100px]">
                    {formatCurrency(data.taxAmount)}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-6">
      {/* Show both scenarios if user doesn't know NHF status */}
      { renderBreakdownTable(breakdown) }
      {
        withNHF && (
            <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                <p className="text-blue-800 text-sm">
                    <strong>Note:</strong> NHF (National Housing Fund) is optional for private sector employees. 
                    If you participate, you'll pay 2.5% of your basic salary but this amount is tax-deductible.
                </p>
                </CardContent>
            </Card>
        )
      }
    </div>
  )
}

import TaxCalculator from '@/components/TaxCalculator'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Nigeria Tax Reform 2025
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Understanding the Nigeria Tax Act 2025 (effective January 1, 2026)
          </p>
        </header>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Educational Content */}
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Nigeria Tax Enlightenment
              </h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 mb-4">
                  The Nigeria Tax Act 2025 is a big update to how taxes work in Nigeria. 
                  It started as the "Nigeria Tax Bill 2024" but became law in 2025. It kicks in on January 1, 2026. 
                  The goal? Make taxes easier, fairer, and better for collecting money to build Government projects.
                </p>

                <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">Why the Change?</h3>
                <p className="text-gray-700 mb-3">Nigeria's old tax rules were messy and outdated. Here's why they're fixing it, in plain steps:</p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
                  <li>Fix Overlapping Taxes: Before, people and businesses paid the same type of tax multiple times 
                    (like double-charging). This confuses everyone and makes it hard to follow rules. 
                    The new law removes extras to keep it simple.</li>
                  <li>Boost Compliance (Get More People Paying): Not enough Nigerians pay taxes on 
                    time or at all because the system was too complicated. 
                    Low payments mean less money for the government. 
                    The reform makes rules clearer so more people join in without hassle.</li>
                  <li>Cut Inefficiencies (Save Time and Money): Old ways wasted time and cash on paperwork, 
                    arguments, and slow collection. The new act uses one main set of rules instead of 
                    scattered ones, plus digital tools (like online filing) to speed things up.</li>
                </ul>

                <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">What It Combines (Consolidates Rules)</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
                  <li>Personal Income Tax: On what you earn from jobs or side gigs.</li>
                  <li>Corporate Tax: On business profits.</li>
                  <li>VAT (Value-Added Tax): On buying goods/services (stays at 7.5%).</li>
                  <li>And More: Like capital gains (selling assets) and other small taxes.</li>
                </ul>

                <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">Enactment</h3>
                <p className="text-gray-700 mb-4">
                  Signed by President Bola Ahmed Tinubu on June 26, 2025, as the Nigeria Tax Act 2025.
                </p>

                <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">Why It Matters</h3>
                <p className="text-gray-700 mb-4">
                  Biggest revamp in decades, inspired by OECD, to fund infrastructure and reduce oil dependency.
                </p>

                <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">How Your Tax Will Be Calculated</h3>
                <ol className="list-decimal list-inside space-y-3 text-gray-700">
                  <li>
                    <strong>Determine Gross Income (GI):</strong> Sum of Basic Salary, Housing Allowance, 
                    Transport Allowance, and all other earnings.
                  </li>
                  <li>
                    <strong>Calculate Statutory Deductions (Tax-Exempt):</strong>
                    <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                      <li>Pension: 8% of (Basic + Housing + Transport)</li>
                      <li>NHF (National Housing Fund): 2.5% of Basic Salary (optional for private sector; deductible if paid)</li>
                      <li>NHIS (Health Insurance): Typically 5% of Basic</li>
                      <li>Life Assurance: 100% of premium paid (verified)</li>
                    </ul>
                  </li>
                  <li>
                    <strong>Apply New Relief:</strong>
                    <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                      <li>Old: Consolidated Relief Allowance abolished</li>
                      <li>New Rent Relief: Min(20% of Annual Rent Paid, ₦500,000). If no rent, 0</li>
                    </ul>
                  </li>
                  <li>
                    <strong>Chargeable Income = Gross Income - (Statutory Deductions + Rent Relief)</strong>
                  </li>
                  <li>
                    <strong>Apply Tax Bands:</strong>
                    <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                      <li>Band 1: First ₦800,000 at 0% = 0</li>
                      <li>Band 2: Next ₦2,200,000 at 15% = up to ₦330,000</li>
                      <li>Band 3: Next ₦9,000,000 at 18% = up to ₦1,620,000</li>
                      <li>Band 4: Next ₦13,000,000 at 21% = up to ₦2,730,000</li>
                      <li>Band 5: Next ₦25,000,000 at 23% = up to ₦5,750,000</li>
                      <li>Band 6: Above ₦50,000,000 at 25%</li>
                    </ul>
                  </li>
                </ol>

                <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">Other Notes</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>VAT: 7.5%, with electronic invoicing mandatory</li>
                  <li>Zero-Rated Goods: Expanded for basics like food, medicine, education, public transport</li>
                </ul>

                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Citations:</strong> <a href='https://tat.gov.ng/Nigeria-Tax-Act-2025.pdf'>Nigeria Tax Act 2025.</a>
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Tax Calculator */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <TaxCalculator />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
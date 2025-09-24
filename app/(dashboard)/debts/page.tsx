'use client'

import { useState } from 'react'
import { 
  CreditCard, 
  TrendingDown, 
  Calendar,
  Plus,
  Edit2,
  Trash2,
  Calculator,
  AlertCircle
} from 'lucide-react'

// Mock debts data
const mockDebts = [
  {
    id: '1',
    name: 'Chase Sapphire Credit Card',
    type: 'cc',
    balance: 3500,
    apr: 19.99,
    minPayment: 120,
    dueDay: 15,
  },
  {
    id: '2',
    name: 'Car Loan',
    type: 'loan',
    balance: 12500,
    apr: 4.5,
    minPayment: 350,
    dueDay: 1,
  },
  {
    id: '3',
    name: 'Student Loan',
    type: 'loan',
    balance: 25000,
    apr: 5.8,
    minPayment: 280,
    dueDay: 10,
  },
  {
    id: '4',
    name: 'Personal Loan',
    type: 'other',
    balance: 5000,
    apr: 12.5,
    minPayment: 150,
    dueDay: 20,
  },
]

export default function DebtsPage() {
  const [selectedStrategy, setSelectedStrategy] = useState('avalanche')
  const [extraPayment, setExtraPayment] = useState(500)

  const totalDebt = mockDebts.reduce((sum, debt) => sum + debt.balance, 0)
  const totalMinPayment = mockDebts.reduce((sum, debt) => sum + debt.minPayment, 0)
  const averageAPR = mockDebts.reduce((sum, debt) => sum + debt.apr, 0) / mockDebts.length

  // Simple payoff calculation
  const calculatePayoff = () => {
    const monthlyPayment = totalMinPayment + extraPayment
    const monthlyRate = averageAPR / 100 / 12
    const months = Math.log(monthlyPayment / (monthlyPayment - totalDebt * monthlyRate)) / Math.log(1 + monthlyRate)
    return Math.ceil(months)
  }

  const payoffMonths = calculatePayoff()
  const payoffYears = Math.floor(payoffMonths / 12)
  const remainingMonths = payoffMonths % 12

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Debts</h1>
          <p className="text-base-content/60 mt-1">
            Manage your debts and plan your payoff strategy
          </p>
        </div>
        <button className="btn btn-primary btn-sm">
          <Plus className="h-4 w-4" />
          Add Debt
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-base-content/60">Total Debt</p>
                <p className="text-2xl font-bold text-error">
                  ${totalDebt.toLocaleString()}
                </p>
                <p className="text-sm text-base-content/60 mt-1">
                  {mockDebts.length} accounts
                </p>
              </div>
              <CreditCard className="h-8 w-8 text-error opacity-20" />
            </div>
          </div>
        </div>
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-base-content/60">Monthly Payment</p>
                <p className="text-2xl font-bold">
                  ${totalMinPayment.toLocaleString()}
                </p>
                <p className="text-sm text-base-content/60 mt-1">Minimum due</p>
              </div>
              <Calendar className="h-8 w-8 text-warning opacity-20" />
            </div>
          </div>
        </div>
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-base-content/60">Average APR</p>
                <p className="text-2xl font-bold">
                  {averageAPR.toFixed(1)}%
                </p>
                <p className="text-sm text-base-content/60 mt-1">Weighted average</p>
              </div>
              <TrendingDown className="h-8 w-8 text-primary opacity-20" />
            </div>
          </div>
        </div>
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-base-content/60">Payoff Time</p>
                <p className="text-2xl font-bold">
                  {payoffYears}y {remainingMonths}m
                </p>
                <p className="text-sm text-success mt-1">
                  With +${extraPayment}/mo
                </p>
              </div>
              <Calculator className="h-8 w-8 text-success opacity-20" />
            </div>
          </div>
        </div>
      </div>

      {/* Debts List */}
      <div className="card bg-base-100 shadow-sm border border-base-200">
        <div className="card-body">
          <h2 className="card-title text-lg mb-4">Your Debts</h2>
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Balance</th>
                  <th>APR</th>
                  <th>Min Payment</th>
                  <th>Due Day</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {mockDebts.map((debt) => (
                  <tr key={debt.id} className="hover">
                    <td>
                      <div>
                        <p className="font-medium">{debt.name}</p>
                      </div>
                    </td>
                    <td>
                      <span className={`badge badge-sm ${
                        debt.type === 'cc' ? 'badge-warning' : 
                        debt.type === 'loan' ? 'badge-info' : 
                        'badge-outline'
                      }`}>
                        {debt.type === 'cc' ? 'Credit Card' : 
                         debt.type === 'loan' ? 'Loan' : 'Other'}
                      </span>
                    </td>
                    <td>
                      <span className="font-semibold text-error">
                        ${debt.balance.toLocaleString()}
                      </span>
                    </td>
                    <td>{debt.apr}%</td>
                    <td>${debt.minPayment}</td>
                    <td>
                      <span className="badge badge-outline badge-sm">
                        {debt.dueDay}th
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-1">
                        <button className="btn btn-ghost btn-square btn-sm">
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button className="btn btn-ghost btn-square btn-sm text-error">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Payoff Calculator */}
      <div className="card bg-base-100 shadow-sm border border-base-200">
        <div className="card-body">
          <h2 className="card-title text-lg mb-4">Payoff Calculator</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="label">
                <span className="label-text">Payoff Strategy</span>
              </label>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="radio" 
                    name="strategy" 
                    className="radio radio-primary"
                    value="avalanche"
                    checked={selectedStrategy === 'avalanche'}
                    onChange={(e) => setSelectedStrategy(e.target.value)}
                  />
                  <span className="label-text">
                    <span className="font-medium">Avalanche</span>
                    <span className="text-sm text-base-content/60 block">
                      Pay highest APR first (saves most money)
                    </span>
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="radio" 
                    name="strategy" 
                    className="radio radio-primary"
                    value="snowball"
                    checked={selectedStrategy === 'snowball'}
                    onChange={(e) => setSelectedStrategy(e.target.value)}
                  />
                  <span className="label-text">
                    <span className="font-medium">Snowball</span>
                    <span className="text-sm text-base-content/60 block">
                      Pay smallest balance first (psychological wins)
                    </span>
                  </span>
                </label>
              </div>

              <div className="form-control mt-4">
                <label className="label">
                  <span className="label-text">Extra Monthly Payment</span>
                </label>
                <div className="join">
                  <span className="join-item btn btn-outline">$</span>
                  <input
                    type="number"
                    className="input input-bordered join-item"
                    value={extraPayment}
                    onChange={(e) => setExtraPayment(Number(e.target.value))}
                    min="0"
                    step="50"
                  />
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="2000" 
                  value={extraPayment} 
                  className="range range-primary mt-2"
                  step="50"
                  onChange={(e) => setExtraPayment(Number(e.target.value))}
                />
              </div>
            </div>

            <div>
              <div className="bg-base-200/50 rounded-lg p-6">
                <h3 className="font-semibold mb-4">Payoff Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-base-content/60">Total Monthly Payment</span>
                    <span className="font-semibold">
                      ${(totalMinPayment + extraPayment).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-base-content/60">Time to Payoff</span>
                    <span className="font-semibold">
                      {payoffYears} years, {remainingMonths} months
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-base-content/60">Total Interest</span>
                    <span className="font-semibold text-error">
                      ${Math.round((payoffMonths * (totalMinPayment + extraPayment) - totalDebt)).toLocaleString()}
                    </span>
                  </div>
                  <div className="divider"></div>
                  <div className="alert alert-info">
                    <AlertCircle className="h-4 w-4" />
                    <span className="text-sm">
                      By adding ${extraPayment}/month, you'll save approximately 2 years and $4,500 in interest!
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

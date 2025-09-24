'use client'

import { useState } from 'react'
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar,
  Download,
  Info
} from 'lucide-react'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts'

// Mock cash flow data
const mockMonthlyData = [
  { month: 'Jan', income: 5000, expenses: 3200, net: 1800 },
  { month: 'Feb', income: 5000, expenses: 2800, net: 2200 },
  { month: 'Mar', income: 5500, expenses: 3100, net: 2400 },
  { month: 'Apr', income: 5000, expenses: 3500, net: 1500 },
  { month: 'May', income: 5200, expenses: 2900, net: 2300 },
  { month: 'Jun', income: 5000, expenses: 3300, net: 1700 },
  { month: 'Jul', income: 5000, expenses: 3000, net: 2000 },
  { month: 'Aug', income: 5500, expenses: 3400, net: 2100 },
  { month: 'Sep', income: 5000, expenses: 2700, net: 2300 },
  { month: 'Oct', income: 5200, expenses: 3200, net: 2000 },
  { month: 'Nov', income: 5000, expenses: 3500, net: 1500 },
  { month: 'Dec', income: 6000, expenses: 4200, net: 1800 },
]

const mockProjectionData = [
  { month: 'Jan', actual: 1800, projected: null },
  { month: 'Feb', actual: 2200, projected: null },
  { month: 'Mar', actual: 2400, projected: null },
  { month: 'Apr', actual: 1500, projected: null },
  { month: 'May', actual: 2300, projected: null },
  { month: 'Jun', actual: 1700, projected: null },
  { month: 'Jul', actual: null, projected: 1950 },
  { month: 'Aug', actual: null, projected: 2100 },
  { month: 'Sep', actual: null, projected: 2000 },
]

export default function CashFlowPage() {
  const [timeRange, setTimeRange] = useState('6m')
  const [chartType, setChartType] = useState('area')

  const currentMonthIncome = 5000
  const currentMonthExpenses = 3300
  const averageMonthlyNet = 1967
  const projectedSavings = 23604

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Cash Flow</h1>
          <p className="text-base-content/60 mt-1">
            Track your income and expenses over time
          </p>
        </div>
        <div className="flex gap-2">
          <select 
            className="select select-bordered select-sm"
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
          >
            <option value="3m">Last 3 months</option>
            <option value="6m">Last 6 months</option>
            <option value="12m">Last 12 months</option>
          </select>
          <button className="btn btn-outline btn-sm">
            <Download className="h-4 w-4" />
            Export
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-base-content/60">Monthly Income</p>
                <p className="text-2xl font-bold text-success">
                  +${currentMonthIncome.toLocaleString()}
                </p>
                <p className="text-sm text-base-content/60 mt-1">This month</p>
              </div>
              <TrendingUp className="h-8 w-8 text-success opacity-20" />
            </div>
          </div>
        </div>
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-base-content/60">Monthly Expenses</p>
                <p className="text-2xl font-bold text-error">
                  -${currentMonthExpenses.toLocaleString()}
                </p>
                <p className="text-sm text-base-content/60 mt-1">This month</p>
              </div>
              <TrendingDown className="h-8 w-8 text-error opacity-20" />
            </div>
          </div>
        </div>
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-base-content/60">Average Net</p>
                <p className="text-2xl font-bold">
                  ${averageMonthlyNet.toLocaleString()}
                </p>
                <p className="text-sm text-base-content/60 mt-1">Per month</p>
              </div>
              <Calendar className="h-8 w-8 text-primary opacity-20" />
            </div>
          </div>
        </div>
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-base-content/60">Projected Savings</p>
                <p className="text-2xl font-bold text-primary">
                  ${projectedSavings.toLocaleString()}
                </p>
                <p className="text-sm text-base-content/60 mt-1">Next 12 months</p>
              </div>
              <Info className="h-8 w-8 text-primary opacity-20" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Chart */}
      <div className="card bg-base-100 shadow-sm border border-base-200">
        <div className="card-body">
          <div className="flex items-center justify-between mb-4">
            <h2 className="card-title text-lg">Income vs Expenses</h2>
            <div className="btn-group">
              <button 
                className={`btn btn-sm ${chartType === 'area' ? 'btn-active' : ''}`}
                onClick={() => setChartType('area')}
              >
                Area
              </button>
              <button 
                className={`btn btn-sm ${chartType === 'line' ? 'btn-active' : ''}`}
                onClick={() => setChartType('line')}
              >
                Line
              </button>
              <button 
                className={`btn btn-sm ${chartType === 'bar' ? 'btn-active' : ''}`}
                onClick={() => setChartType('bar')}
              >
                Bar
              </button>
            </div>
          </div>
          
          <ResponsiveContainer width="100%" height={400}>
            {chartType === 'area' ? (
              <AreaChart data={mockMonthlyData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-base-300" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--b1))',
                    border: '1px solid hsl(var(--b2))',
                    borderRadius: '0.5rem'
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="income"
                  stroke="hsl(var(--su))"
                  fill="hsl(var(--su))"
                  fillOpacity={0.6}
                />
                <Area
                  type="monotone"
                  dataKey="expenses"
                  stroke="hsl(var(--er))"
                  fill="hsl(var(--er))"
                  fillOpacity={0.6}
                />
              </AreaChart>
            ) : chartType === 'line' ? (
              <LineChart data={mockMonthlyData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-base-300" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--b1))',
                    border: '1px solid hsl(var(--b2))',
                    borderRadius: '0.5rem'
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="income"
                  stroke="hsl(var(--su))"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="expenses"
                  stroke="hsl(var(--er))"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="net"
                  stroke="hsl(var(--p))"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                />
              </LineChart>
            ) : (
              <BarChart data={mockMonthlyData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-base-300" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--b1))',
                    border: '1px solid hsl(var(--b2))',
                    borderRadius: '0.5rem'
                  }}
                />
                <Legend />
                <Bar dataKey="income" fill="hsl(var(--su))" />
                <Bar dataKey="expenses" fill="hsl(var(--er))" />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Net Flow and Projection */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <h3 className="card-title text-lg mb-4">Net Cash Flow</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={mockMonthlyData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-base-300" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--b1))',
                    border: '1px solid hsl(var(--b2))',
                    borderRadius: '0.5rem'
                  }}
                />
                <Bar 
                  dataKey="net" 
                  fill={(entry: any) => entry.net >= 0 ? 'hsl(var(--su))' : 'hsl(var(--er))'}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <h3 className="card-title text-lg mb-4">Cash Flow Projection</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={mockProjectionData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-base-300" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--b1))',
                    border: '1px solid hsl(var(--b2))',
                    borderRadius: '0.5rem'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="actual"
                  stroke="hsl(var(--p))"
                  strokeWidth={2}
                  connectNulls={false}
                />
                <Line
                  type="monotone"
                  dataKey="projected"
                  stroke="hsl(var(--p))"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  connectNulls={false}
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 p-3 bg-base-200/50 rounded-lg">
              <p className="text-sm text-base-content/60">
                Based on your current spending patterns, you're projected to save 
                <span className="font-semibold text-primary"> ${projectedSavings.toLocaleString()} </span>
                over the next 12 months.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

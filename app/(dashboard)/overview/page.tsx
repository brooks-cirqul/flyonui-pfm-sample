'use client'

import { useEffect, useState } from 'react'
import {
  Wallet,
  TrendingDown,
  CreditCard,
  PiggyBank,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  MoreVertical,
  DollarSign,
  TrendingUp
} from 'lucide-react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar
} from 'recharts'

// Updated mock data with brighter colors
const mockCashFlowData = [
  { month: 'Jan', income: 5000, expenses: 3200, net: 1800 },
  { month: 'Feb', income: 5000, expenses: 2800, net: 2200 },
  { month: 'Mar', income: 5500, expenses: 3100, net: 2400 },
  { month: 'Apr', income: 5000, expenses: 3500, net: 1500 },
  { month: 'May', income: 5200, expenses: 2900, net: 2300 },
  { month: 'Jun', income: 5000, expenses: 3300, net: 1700 },
]

const mockCategoryData = [
  { name: 'Food & Dining', value: 1200, color: '#00D4FF' }, // Bright cyan
  { name: 'Transportation', value: 800, color: '#00FF88' }, // Bright green
  { name: 'Shopping', value: 600, color: '#4ECDC4' }, // Teal
  { name: 'Bills & Utilities', value: 1500, color: '#45B7D1' }, // Blue
  { name: 'Entertainment', value: 400, color: '#96CEB4' }, // Mint green
]

const mockUpcomingBills = [
  { id: 1, name: 'Rent', amount: 1500, dueDate: '2024-01-01', category: 'Bills & Utilities' },
  { id: 2, name: 'Internet', amount: 60, dueDate: '2024-01-05', category: 'Bills & Utilities' },
  { id: 3, name: 'Netflix', amount: 15, dueDate: '2024-01-10', category: 'Entertainment' },
  { id: 4, name: 'Gym Membership', amount: 50, dueDate: '2024-01-15', category: 'Personal Care' },
  { id: 5, name: 'Car Insurance', amount: 120, dueDate: '2024-01-20', category: 'Transportation' },
]

const mockRecentTransactions = [
  { id: 1, name: 'Grocery Store', amount: -120.50, date: '2024-01-15', category: 'Food & Dining' },
  { id: 2, name: 'Salary Deposit', amount: 5000, date: '2024-01-15', category: 'Income' },
  { id: 3, name: 'Gas Station', amount: -45.00, date: '2024-01-14', category: 'Transportation' },
  { id: 4, name: 'Restaurant', amount: -65.00, date: '2024-01-13', category: 'Food & Dining' },
  { id: 5, name: 'Online Shopping', amount: -89.99, date: '2024-01-12', category: 'Shopping' },
]

export default function OverviewPage() {
  const stats = {
    netCash: 12500,
    monthlySpend: 3300,
    upcomingBills: 1745,
    connectedAccounts: 3
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-base-content">Overview</h1>
          <p className="text-base-content/60 mt-2">
            Your financial snapshot for {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn btn-outline btn-primary">
            <TrendingUp className="h-4 w-4 mr-2" />
            Export Report
          </button>
        </div>
      </div>

      {/* Stats Grid - FlyonUI Style */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Net Cash */}
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 shadow-xl border-0">
          <div className="card-body p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-blue-100 text-sm font-medium mb-2">Net Cash</p>
                <p className="text-white text-2xl font-bold mb-1">
                  ${stats.netCash.toLocaleString()}
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-green-300 text-sm font-medium">+12%</span>
                  <span className="text-blue-200 text-xs">vs last month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Wallet className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Monthly Spend */}
        <div className="card bg-gradient-to-br from-red-500 to-red-600 shadow-xl border-0">
          <div className="card-body p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-red-100 text-sm font-medium mb-2">Monthly Spend</p>
                <p className="text-white text-2xl font-bold mb-1">
                  ${stats.monthlySpend.toLocaleString()}
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-red-300 text-sm font-medium">-8%</span>
                  <span className="text-red-200 text-xs">vs last month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <TrendingDown className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Bills */}
        <div className="card bg-gradient-to-br from-yellow-500 to-orange-500 shadow-xl border-0">
          <div className="card-body p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-yellow-100 text-sm font-medium mb-2">Upcoming Bills</p>
                <p className="text-white text-2xl font-bold mb-1">
                  ${stats.upcomingBills.toLocaleString()}
                </p>
                <p className="text-yellow-200 text-xs">Next 30 days</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <CreditCard className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Connected Accounts */}
        <div className="card bg-gradient-to-br from-green-500 to-emerald-500 shadow-xl border-0">
          <div className="card-body p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-green-100 text-sm font-medium mb-2">Accounts</p>
                <p className="text-white text-2xl font-bold mb-1">
                  {stats.connectedAccounts}
                </p>
                <p className="text-green-200 text-xs">Connected accounts</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <PiggyBank className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Cash Flow Chart - Full Width */}
        <div className="xl:col-span-2">
          <div className="card bg-base-100 shadow-xl border border-base-300/50">
            <div className="card-body">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="card-title text-xl font-bold">Cash Flow Overview</h2>
                  <p className="text-base-content/60 text-sm mt-1">Income vs Expenses Trend</p>
                </div>
                <div className="dropdown dropdown-end">
                  <button className="btn btn-ghost btn-circle">
                    <MoreVertical className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={mockCashFlowData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <defs>
                    <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#00D4FF" stopOpacity={0.1}/>
                    </linearGradient>
                    <linearGradient id="expensesGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00FF88" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#00FF88" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--base-300))" opacity={0.3} />
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'hsl(var(--base-content))', fontSize: 12 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'hsl(var(--base-content))', fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--base-100))',
                      border: '1px solid hsl(var(--base-300))',
                      borderRadius: '0.75rem',
                      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="income"
                    stackId="1"
                    stroke="#00D4FF"
                    fill="url(#incomeGradient)"
                    strokeWidth={3}
                  />
                  <Area
                    type="monotone"
                    dataKey="expenses"
                    stackId="2"
                    stroke="#00FF88"
                    fill="url(#expensesGradient)"
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Category Breakdown */}
        <div>
          <div className="card bg-base-100 shadow-xl border border-base-300/50">
            <div className="card-body">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="card-title text-xl font-bold">Top Categories</h2>
                  <p className="text-base-content/60 text-sm mt-1">This Month</p>
                </div>
                <div className="dropdown dropdown-end">
                  <button className="btn btn-ghost btn-circle">
                    <MoreVertical className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <Pie
                    data={mockCategoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {mockCategoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--base-100))',
                      border: '1px solid hsl(var(--base-300))',
                      borderRadius: '0.75rem',
                      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>

              {/* Legend */}
              <div className="space-y-2 mt-4">
                {mockCategoryData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="text-sm text-base-content/80">{item.name}</span>
                    </div>
                    <span className="text-sm font-semibold">${item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tables Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Upcoming Bills */}
        <div className="card bg-base-100 shadow-xl border border-base-300/50">
          <div className="card-body">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="card-title text-xl font-bold">Upcoming Bills</h2>
                <p className="text-base-content/60 text-sm mt-1">Next 30 days</p>
              </div>
              <button className="btn btn-primary btn-sm">View All</button>
            </div>

            <div className="space-y-4">
              {mockUpcomingBills.map((bill) => (
                <div key={bill.id} className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border border-yellow-200/50 dark:border-yellow-800/50 hover:shadow-md transition-all duration-200">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg">
                      <Calendar className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-base-content">{bill.name}</p>
                      <p className="text-sm text-base-content/60">
                        Due {new Date(bill.dueDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg text-error">${bill.amount}</p>
                    <p className="text-xs text-base-content/50">{bill.category}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="card bg-base-100 shadow-xl border border-base-300/50">
          <div className="card-body">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="card-title text-xl font-bold">Recent Transactions</h2>
                <p className="text-base-content/60 text-sm mt-1">Latest activity</p>
              </div>
              <button className="btn btn-primary btn-sm">View All</button>
            </div>

            <div className="space-y-4">
              {mockRecentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-4 rounded-xl bg-base-200/50 hover:bg-base-300/50 transition-all duration-200 cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg ${
                      transaction.amount > 0
                        ? 'bg-gradient-to-br from-green-400 to-emerald-500'
                        : 'bg-gradient-to-br from-gray-400 to-gray-500'
                    }`}>
                      {transaction.amount > 0 ? (
                        <ArrowDownRight className="h-6 w-6 text-white" />
                      ) : (
                        <ArrowUpRight className="h-6 w-6 text-white" />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-base-content">{transaction.name}</p>
                      <p className="text-sm text-base-content/60">{transaction.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold text-lg ${
                      transaction.amount > 0 ? 'text-success' : 'text-base-content'
                    }`}>
                      {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                    </p>
                    <p className="text-xs text-base-content/50">
                      {new Date(transaction.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
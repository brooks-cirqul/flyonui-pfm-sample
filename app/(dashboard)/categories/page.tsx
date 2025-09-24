'use client'

import { useState } from 'react'
import { 
  Plus, 
  Edit2, 
  Trash2, 
  DollarSign,
  TrendingUp,
  AlertCircle,
  Check,
  X
} from 'lucide-react'
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip
} from 'recharts'

// Mock categories data
const mockCategories = [
  { id: '1', name: 'Food & Dining', color: '#FF6B6B', spent: 1200, budget: 1500, transactions: 45 },
  { id: '2', name: 'Transportation', color: '#4ECDC4', spent: 800, budget: 1000, transactions: 23 },
  { id: '3', name: 'Shopping', color: '#45B7D1', spent: 600, budget: 500, transactions: 12 },
  { id: '4', name: 'Bills & Utilities', color: '#FECA57', spent: 1500, budget: 1600, transactions: 8 },
  { id: '5', name: 'Entertainment', color: '#96CEB4', spent: 400, budget: 400, transactions: 15 },
  { id: '6', name: 'Healthcare', color: '#48DBFB', spent: 250, budget: 300, transactions: 3 },
  { id: '7', name: 'Education', color: '#0ABDE3', spent: 0, budget: 200, transactions: 0 },
  { id: '8', name: 'Personal Care', color: '#F368E0', spent: 150, budget: 200, transactions: 6 },
]

const mockRules = [
  { id: '1', pattern: 'WHOLE FOODS*', category: 'Food & Dining', priority: 1, enabled: true },
  { id: '2', pattern: 'SHELL*', category: 'Transportation', priority: 2, enabled: true },
  { id: '3', pattern: 'AMAZON*', category: 'Shopping', priority: 3, enabled: true },
  { id: '4', pattern: 'NETFLIX*', category: 'Entertainment', priority: 4, enabled: true },
  { id: '5', pattern: 'STARBUCKS*', category: 'Food & Dining', priority: 5, enabled: false },
]

export default function CategoriesPage() {
  const [activeTab, setActiveTab] = useState('categories')
  const [editingBudget, setEditingBudget] = useState<string | null>(null)
  const [budgetValue, setBudgetValue] = useState('')

  const pieData = mockCategories.map(cat => ({
    name: cat.name,
    value: cat.spent,
    color: cat.color
  }))

  const totalSpent = mockCategories.reduce((sum, cat) => sum + cat.spent, 0)
  const totalBudget = mockCategories.reduce((sum, cat) => sum + cat.budget, 0)

  const startEditBudget = (categoryId: string, currentBudget: number) => {
    setEditingBudget(categoryId)
    setBudgetValue(currentBudget.toString())
  }

  const saveBudget = () => {
    // Save budget logic here
    setEditingBudget(null)
    setBudgetValue('')
  }

  const cancelEdit = () => {
    setEditingBudget(null)
    setBudgetValue('')
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Categories & Budgets</h1>
          <p className="text-base-content/60 mt-1">
            Manage spending categories and monthly budgets
          </p>
        </div>
        <button className="btn btn-primary btn-sm">
          <Plus className="h-4 w-4" />
          Add Category
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-base-content/60">Total Spent</p>
                <p className="text-2xl font-bold">${totalSpent.toLocaleString()}</p>
                <p className="text-sm text-base-content/60 mt-1">This month</p>
              </div>
              <DollarSign className="h-8 w-8 text-primary opacity-20" />
            </div>
          </div>
        </div>
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-base-content/60">Total Budget</p>
                <p className="text-2xl font-bold">${totalBudget.toLocaleString()}</p>
                <p className="text-sm text-success mt-1">
                  ${(totalBudget - totalSpent).toLocaleString()} remaining
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-success opacity-20" />
            </div>
          </div>
        </div>
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-base-content/60">Over Budget</p>
                <p className="text-2xl font-bold">1</p>
                <p className="text-sm text-error mt-1">Shopping (+$100)</p>
              </div>
              <AlertCircle className="h-8 w-8 text-error opacity-20" />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs tabs-bordered">
        <button 
          className={`tab ${activeTab === 'categories' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('categories')}
        >
          Categories & Budgets
        </button>
        <button 
          className={`tab ${activeTab === 'rules' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('rules')}
        >
          Auto-Categorization Rules
        </button>
        <button 
          className={`tab ${activeTab === 'breakdown' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('breakdown')}
        >
          Spending Breakdown
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'categories' && (
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body p-0">
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Spent</th>
                    <th>Budget</th>
                    <th>Progress</th>
                    <th>Transactions</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {mockCategories.map((category) => {
                    const percentage = category.budget > 0 
                      ? (category.spent / category.budget) * 100 
                      : 0
                    const isOverBudget = category.spent > category.budget
                    
                    return (
                      <tr key={category.id} className="hover">
                        <td>
                          <div className="flex items-center gap-3">
                            <div 
                              className="w-4 h-4 rounded-full"
                              style={{ backgroundColor: category.color }}
                            />
                            <span className="font-medium">{category.name}</span>
                          </div>
                        </td>
                        <td>
                          <span className={isOverBudget ? 'text-error font-semibold' : ''}>
                            ${category.spent.toLocaleString()}
                          </span>
                        </td>
                        <td>
                          {editingBudget === category.id ? (
                            <div className="flex items-center gap-2">
                              <input
                                type="number"
                                className="input input-bordered input-sm w-24"
                                value={budgetValue}
                                onChange={(e) => setBudgetValue(e.target.value)}
                              />
                              <button 
                                className="btn btn-ghost btn-square btn-sm"
                                onClick={saveBudget}
                              >
                                <Check className="h-4 w-4 text-success" />
                              </button>
                              <button 
                                className="btn btn-ghost btn-square btn-sm"
                                onClick={cancelEdit}
                              >
                                <X className="h-4 w-4 text-error" />
                              </button>
                            </div>
                          ) : (
                            <button
                              className="text-left hover:text-primary"
                              onClick={() => startEditBudget(category.id, category.budget)}
                            >
                              ${category.budget.toLocaleString()}
                            </button>
                          )}
                        </td>
                        <td>
                          <div className="flex items-center gap-2 min-w-32">
                            <progress 
                              className={`progress ${
                                isOverBudget ? 'progress-error' : 
                                percentage > 80 ? 'progress-warning' : 
                                'progress-success'
                              }`} 
                              value={Math.min(percentage, 100)} 
                              max="100"
                            />
                            <span className="text-sm text-base-content/60">
                              {Math.round(percentage)}%
                            </span>
                          </div>
                        </td>
                        <td>
                          <span className="badge badge-outline badge-sm">
                            {category.transactions}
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
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'rules' && (
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Auto-Categorization Rules</h3>
              <button className="btn btn-outline btn-sm">
                <Plus className="h-4 w-4" />
                Add Rule
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Priority</th>
                    <th>Pattern</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {mockRules.map((rule) => (
                    <tr key={rule.id} className="hover">
                      <td>
                        <span className="badge badge-outline">{rule.priority}</span>
                      </td>
                      <td>
                        <code className="text-sm bg-base-200 px-2 py-1 rounded">
                          {rule.pattern}
                        </code>
                      </td>
                      <td>{rule.category}</td>
                      <td>
                        <input 
                          type="checkbox" 
                          className="toggle toggle-success toggle-sm" 
                          defaultChecked={rule.enabled}
                        />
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
      )}

      {activeTab === 'breakdown' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card bg-base-100 shadow-sm border border-base-200">
            <div className="card-body">
              <h3 className="card-title text-lg mb-4">Spending by Category</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number) => `$${value.toLocaleString()}`}
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--b1))',
                      border: '1px solid hsl(var(--b2))',
                      borderRadius: '0.5rem'
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card bg-base-100 shadow-sm border border-base-200">
            <div className="card-body">
              <h3 className="card-title text-lg mb-4">Top Spending Categories</h3>
              <div className="space-y-3">
                {mockCategories
                  .sort((a, b) => b.spent - a.spent)
                  .slice(0, 5)
                  .map((category) => (
                    <div key={category.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: category.color }}
                        />
                        <span className="font-medium">{category.name}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">${category.spent.toLocaleString()}</p>
                        <p className="text-sm text-base-content/60">
                          {Math.round((category.spent / totalSpent) * 100)}% of total
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

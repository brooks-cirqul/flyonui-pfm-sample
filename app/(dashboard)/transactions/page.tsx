'use client'

import { useState } from 'react'
import { 
  Search, 
  Filter, 
  Download, 
  Calendar,
  ArrowUpDown,
  MoreHorizontal,
  Edit2,
  Trash2,
  Tag
} from 'lucide-react'

// Mock transactions data
const mockTransactions = [
  {
    id: '1',
    date: '2024-01-15',
    name: 'Whole Foods Market',
    merchant: 'Whole Foods',
    category: 'Food & Dining',
    account: 'Chase Checking',
    amount: -125.43,
    status: 'cleared'
  },
  {
    id: '2',
    date: '2024-01-15',
    name: 'Direct Deposit - Salary',
    merchant: 'Employer Inc',
    category: 'Income',
    account: 'Chase Checking',
    amount: 5000.00,
    status: 'cleared'
  },
  {
    id: '3',
    date: '2024-01-14',
    name: 'Shell Gas Station',
    merchant: 'Shell',
    category: 'Transportation',
    account: 'Chase Credit',
    amount: -65.00,
    status: 'cleared'
  },
  {
    id: '4',
    date: '2024-01-14',
    name: 'Netflix Subscription',
    merchant: 'Netflix',
    category: 'Entertainment',
    account: 'Chase Credit',
    amount: -15.99,
    status: 'pending'
  },
  {
    id: '5',
    date: '2024-01-13',
    name: 'Amazon Purchase',
    merchant: 'Amazon',
    category: 'Shopping',
    account: 'Chase Credit',
    amount: -234.56,
    status: 'cleared'
  },
  {
    id: '6',
    date: '2024-01-13',
    name: 'Starbucks Coffee',
    merchant: 'Starbucks',
    category: 'Food & Dining',
    account: 'Chase Checking',
    amount: -5.75,
    status: 'cleared'
  },
  {
    id: '7',
    date: '2024-01-12',
    name: 'Uber Ride',
    merchant: 'Uber',
    category: 'Transportation',
    account: 'Chase Credit',
    amount: -23.45,
    status: 'cleared'
  },
  {
    id: '8',
    date: '2024-01-12',
    name: 'Target Store',
    merchant: 'Target',
    category: 'Shopping',
    account: 'Chase Checking',
    amount: -87.32,
    status: 'cleared'
  },
]

const categories = [
  'All Categories',
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Bills & Utilities',
  'Healthcare',
  'Income',
  'Transfer',
  'Other'
]

const accounts = [
  'All Accounts',
  'Chase Checking',
  'Chase Credit',
  'Wells Fargo Savings'
]

export default function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [selectedAccount, setSelectedAccount] = useState('All Accounts')
  const [selectedTransactions, setSelectedTransactions] = useState<string[]>([])

  const toggleTransaction = (id: string) => {
    setSelectedTransactions(prev =>
      prev.includes(id) 
        ? prev.filter(tid => tid !== id)
        : [...prev, id]
    )
  }

  const toggleAll = () => {
    if (selectedTransactions.length === mockTransactions.length) {
      setSelectedTransactions([])
    } else {
      setSelectedTransactions(mockTransactions.map(t => t.id))
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Transactions</h1>
          <p className="text-base-content/60 mt-1">
            Manage and categorize your transactions
          </p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-outline btn-sm">
            <Download className="h-4 w-4" />
            Export
          </button>
          <button className="btn btn-primary btn-sm">
            <Tag className="h-4 w-4" />
            Bulk Categorize
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card bg-base-100 shadow-sm border border-base-200">
        <div className="card-body">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-1">
              <div className="form-control">
                <div className="input-group">
                  <span className="input-group-text">
                    <Search className="h-4 w-4" />
                  </span>
                  <input
                    type="text"
                    placeholder="Search transactions..."
                    className="input input-bordered w-full"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <select 
                className="select select-bordered w-full"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Account Filter */}
            <div>
              <select 
                className="select select-bordered w-full"
                value={selectedAccount}
                onChange={(e) => setSelectedAccount(e.target.value)}
              >
                {accounts.map(acc => (
                  <option key={acc} value={acc}>{acc}</option>
                ))}
              </select>
            </div>

            {/* Date Range */}
            <div>
              <button className="btn btn-outline w-full">
                <Calendar className="h-4 w-4" />
                Last 30 Days
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="card bg-base-100 shadow-sm border border-base-200">
        <div className="card-body p-0">
          <div className="overflow-x-auto">
            <table className="table table-zebra">
              <thead>
                <tr>
                  <th>
                    <input 
                      type="checkbox" 
                      className="checkbox checkbox-sm"
                      checked={selectedTransactions.length === mockTransactions.length}
                      onChange={toggleAll}
                    />
                  </th>
                  <th>
                    <button className="flex items-center gap-1 hover:text-primary">
                      Date
                      <ArrowUpDown className="h-4 w-4" />
                    </button>
                  </th>
                  <th>Transaction</th>
                  <th>Category</th>
                  <th>Account</th>
                  <th className="text-right">
                    <button className="flex items-center gap-1 hover:text-primary ml-auto">
                      Amount
                      <ArrowUpDown className="h-4 w-4" />
                    </button>
                  </th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {mockTransactions.map((transaction) => (
                  <tr key={transaction.id} className="hover">
                    <td>
                      <input 
                        type="checkbox" 
                        className="checkbox checkbox-sm"
                        checked={selectedTransactions.includes(transaction.id)}
                        onChange={() => toggleTransaction(transaction.id)}
                      />
                    </td>
                    <td>
                      <span className="text-sm">
                        {new Date(transaction.date).toLocaleDateString()}
                      </span>
                    </td>
                    <td>
                      <div>
                        <p className="font-medium">{transaction.name}</p>
                        <p className="text-sm text-base-content/60">{transaction.merchant}</p>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-outline badge-sm">
                        {transaction.category}
                      </span>
                    </td>
                    <td>
                      <span className="text-sm">{transaction.account}</span>
                    </td>
                    <td className="text-right">
                      <span className={`font-semibold ${
                        transaction.amount > 0 ? 'text-success' : ''
                      }`}>
                        {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                      </span>
                    </td>
                    <td>
                      <span className={`badge badge-sm ${
                        transaction.status === 'cleared' 
                          ? 'badge-success' 
                          : 'badge-warning'
                      }`}>
                        {transaction.status}
                      </span>
                    </td>
                    <td>
                      <div className="dropdown dropdown-end">
                        <button className="btn btn-ghost btn-square btn-sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                        <ul className="dropdown-menu dropdown-menu-bottom-end mt-2 z-[1] p-2 shadow-lg bg-base-100 rounded-box w-52">
                          <li>
                            <a className="menu-item">
                              <Edit2 className="h-4 w-4" />
                              Edit
                            </a>
                          </li>
                          <li>
                            <a className="menu-item">
                              <Tag className="h-4 w-4" />
                              Categorize
                            </a>
                          </li>
                          <li className="menu-divider"></li>
                          <li>
                            <a className="menu-item text-error">
                              <Trash2 className="h-4 w-4" />
                              Delete
                            </a>
                          </li>
                        </ul>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between p-4 border-t border-base-200">
            <p className="text-sm text-base-content/60">
              Showing 1 to {mockTransactions.length} of {mockTransactions.length} results
            </p>
            <div className="join">
              <button className="join-item btn btn-sm">«</button>
              <button className="join-item btn btn-sm btn-active">1</button>
              <button className="join-item btn btn-sm">2</button>
              <button className="join-item btn btn-sm">3</button>
              <button className="join-item btn btn-sm">»</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

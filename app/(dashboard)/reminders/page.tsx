'use client'

import { useState } from 'react'
import { 
  Bell, 
  Calendar, 
  Clock,
  Plus,
  Check,
  X,
  Mail,
  MessageSquare,
  Smartphone
} from 'lucide-react'

// Mock reminders data
const mockReminders = [
  {
    id: '1',
    title: 'Pay Chase Credit Card',
    dueDate: '2024-01-15',
    amount: 120,
    category: 'Credit Card',
    status: 'pending',
    channel: 'email',
    recurring: true,
  },
  {
    id: '2',
    title: 'Rent Payment',
    dueDate: '2024-01-01',
    amount: 1500,
    category: 'Bills',
    status: 'pending',
    channel: 'email',
    recurring: true,
  },
  {
    id: '3',
    title: 'Car Insurance',
    dueDate: '2024-01-20',
    amount: 150,
    category: 'Insurance',
    status: 'pending',
    channel: 'sms',
    recurring: true,
  },
  {
    id: '4',
    title: 'Netflix Subscription',
    dueDate: '2024-01-10',
    amount: 15.99,
    category: 'Subscription',
    status: 'done',
    channel: 'push',
    recurring: true,
  },
  {
    id: '5',
    title: 'Gym Membership',
    dueDate: '2024-01-05',
    amount: 50,
    category: 'Personal',
    status: 'pending',
    channel: 'email',
    recurring: true,
  },
]

export default function RemindersPage() {
  const [filter, setFilter] = useState('all')
  
  const upcomingCount = mockReminders.filter(r => r.status === 'pending').length
  const completedCount = mockReminders.filter(r => r.status === 'done').length
  const totalAmount = mockReminders
    .filter(r => r.status === 'pending')
    .reduce((sum, r) => sum + r.amount, 0)

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'email': return <Mail className="h-4 w-4" />
      case 'sms': return <MessageSquare className="h-4 w-4" />
      case 'push': return <Smartphone className="h-4 w-4" />
      default: return <Bell className="h-4 w-4" />
    }
  }

  const getDaysUntilDue = (dueDate: string) => {
    const due = new Date(dueDate)
    const today = new Date()
    const diffTime = due.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const filteredReminders = filter === 'all' 
    ? mockReminders 
    : mockReminders.filter(r => r.status === filter)

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Reminders</h1>
          <p className="text-base-content/60 mt-1">
            Never miss a payment with smart reminders
          </p>
        </div>
        <button className="btn btn-primary btn-sm">
          <Plus className="h-4 w-4" />
          Add Reminder
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-base-content/60">Upcoming</p>
                <p className="text-2xl font-bold">{upcomingCount}</p>
                <p className="text-sm text-base-content/60 mt-1">Reminders</p>
              </div>
              <Bell className="h-8 w-8 text-warning opacity-20" />
            </div>
          </div>
        </div>
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-base-content/60">Total Due</p>
                <p className="text-2xl font-bold">${totalAmount.toLocaleString()}</p>
                <p className="text-sm text-base-content/60 mt-1">This month</p>
              </div>
              <Calendar className="h-8 w-8 text-primary opacity-20" />
            </div>
          </div>
        </div>
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-base-content/60">Completed</p>
                <p className="text-2xl font-bold">{completedCount}</p>
                <p className="text-sm text-success mt-1">On time</p>
              </div>
              <Check className="h-8 w-8 text-success opacity-20" />
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="tabs tabs-boxed">
        <button 
          className={`tab ${filter === 'all' ? 'tab-active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button 
          className={`tab ${filter === 'pending' ? 'tab-active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pending
        </button>
        <button 
          className={`tab ${filter === 'done' ? 'tab-active' : ''}`}
          onClick={() => setFilter('done')}
        >
          Completed
        </button>
      </div>

      {/* Reminders List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredReminders.map((reminder) => {
          const daysUntil = getDaysUntilDue(reminder.dueDate)
          const isOverdue = daysUntil < 0 && reminder.status === 'pending'
          const isDueSoon = daysUntil <= 3 && daysUntil >= 0 && reminder.status === 'pending'
          
          return (
            <div 
              key={reminder.id} 
              className={`card bg-base-100 shadow-sm border ${
                isOverdue ? 'border-error' : 
                isDueSoon ? 'border-warning' : 
                'border-base-200'
              }`}
            >
              <div className="card-body">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className={`font-semibold ${
                        reminder.status === 'done' ? 'line-through text-base-content/50' : ''
                      }`}>
                        {reminder.title}
                      </h3>
                      {reminder.recurring && (
                        <span className="badge badge-outline badge-xs">Recurring</span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-base-content/60">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(reminder.dueDate).toLocaleDateString()}
                      </span>
                      {isOverdue && (
                        <span className="text-error font-medium">
                          Overdue by {Math.abs(daysUntil)} days
                        </span>
                      )}
                      {isDueSoon && (
                        <span className="text-warning font-medium">
                          Due in {daysUntil} days
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-4 mt-3">
                      <span className="text-lg font-semibold">
                        ${reminder.amount.toFixed(2)}
                      </span>
                      <span className="badge badge-sm">
                        {reminder.category}
                      </span>
                      <span className="flex items-center gap-1 text-sm text-base-content/60">
                        {getChannelIcon(reminder.channel)}
                        <span className="capitalize">{reminder.channel}</span>
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {reminder.status === 'pending' ? (
                      <>
                        <button className="btn btn-ghost btn-square btn-sm text-success">
                          <Check className="h-4 w-4" />
                        </button>
                        <button className="btn btn-ghost btn-square btn-sm">
                          <Clock className="h-4 w-4" />
                        </button>
                      </>
                    ) : (
                      <button className="btn btn-ghost btn-square btn-sm">
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Empty State */}
      {filteredReminders.length === 0 && (
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body text-center py-12">
            <Bell className="h-12 w-12 text-base-content/20 mx-auto mb-4" />
            <h3 className="text-lg font-semibold">No reminders found</h3>
            <p className="text-base-content/60 mt-1">
              {filter === 'pending' ? 'No pending reminders' : 
               filter === 'done' ? 'No completed reminders' : 
               'Create your first reminder to get started'}
            </p>
            {filter === 'all' && (
              <button className="btn btn-primary btn-sm mx-auto mt-4">
                <Plus className="h-4 w-4" />
                Add Reminder
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

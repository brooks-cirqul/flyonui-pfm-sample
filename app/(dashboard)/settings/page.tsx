'use client'

import { useState } from 'react'
import { 
  User, 
  CreditCard, 
  Bell, 
  Shield,
  Download,
  Key,
  Link2,
  Trash2,
  Check,
  AlertCircle
} from 'lucide-react'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile')
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
    billReminders: true,
    budgetAlerts: true,
    weeklyReport: false,
  })

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-base-content/60 mt-1">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Settings Navigation */}
        <div className="w-full lg:w-64">
          <ul className="menu bg-base-100 rounded-box border border-base-200">
            <li>
              <button 
                className={activeTab === 'profile' ? 'active' : ''}
                onClick={() => setActiveTab('profile')}
              >
                <User className="h-4 w-4" />
                Profile
              </button>
            </li>
            <li>
              <button 
                className={activeTab === 'connections' ? 'active' : ''}
                onClick={() => setActiveTab('connections')}
              >
                <Link2 className="h-4 w-4" />
                Connections
              </button>
            </li>
            <li>
              <button 
                className={activeTab === 'notifications' ? 'active' : ''}
                onClick={() => setActiveTab('notifications')}
              >
                <Bell className="h-4 w-4" />
                Notifications
              </button>
            </li>
            <li>
              <button 
                className={activeTab === 'security' ? 'active' : ''}
                onClick={() => setActiveTab('security')}
              >
                <Shield className="h-4 w-4" />
                Security
              </button>
            </li>
            <li>
              <button 
                className={activeTab === 'data' ? 'active' : ''}
                onClick={() => setActiveTab('data')}
              >
                <Download className="h-4 w-4" />
                Data & Export
              </button>
            </li>
          </ul>
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          {activeTab === 'profile' && (
            <div className="card bg-base-100 shadow-sm border border-base-200">
              <div className="card-body">
                <h2 className="card-title text-lg mb-4">Profile Information</h2>
                
                <div className="space-y-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Full Name</span>
                    </label>
                    <input 
                      type="text" 
                      className="input input-bordered" 
                      defaultValue="John Doe"
                    />
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Email</span>
                    </label>
                    <input 
                      type="email" 
                      className="input input-bordered" 
                      defaultValue="john.doe@example.com"
                    />
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Phone</span>
                    </label>
                    <input 
                      type="tel" 
                      className="input input-bordered" 
                      defaultValue="+1 (555) 123-4567"
                    />
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Currency</span>
                    </label>
                    <select className="select select-bordered">
                      <option>USD - US Dollar</option>
                      <option>EUR - Euro</option>
                      <option>GBP - British Pound</option>
                      <option>CAD - Canadian Dollar</option>
                    </select>
                  </div>
                  
                  <div className="flex gap-2">
                    <button className="btn btn-primary">Save Changes</button>
                    <button className="btn btn-outline">Cancel</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'connections' && (
            <div className="space-y-4">
              <div className="card bg-base-100 shadow-sm border border-base-200">
                <div className="card-body">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="card-title text-lg">Bank Connections</h2>
                    <button className="btn btn-primary btn-sm">
                      <CreditCard className="h-4 w-4" />
                      Add Bank
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 bg-base-200/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <CreditCard className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">Chase Bank</p>
                          <p className="text-sm text-base-content/60">3 accounts connected</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="badge badge-success badge-sm">Active</span>
                        <button className="btn btn-ghost btn-square btn-sm">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-base-200/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <CreditCard className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">Wells Fargo</p>
                          <p className="text-sm text-base-content/60">1 account connected</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="badge badge-warning badge-sm">Needs Update</span>
                        <button className="btn btn-ghost btn-square btn-sm">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="alert alert-info">
                <AlertCircle className="h-4 w-4" />
                <span>Bank connections are secured with 256-bit encryption and read-only access through Plaid.</span>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card bg-base-100 shadow-sm border border-base-200">
              <div className="card-body">
                <h2 className="card-title text-lg mb-4">Notification Preferences</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-3">Notification Channels</h3>
                    <div className="space-y-3">
                      <label className="flex items-center justify-between">
                        <span className="label-text">Email Notifications</span>
                        <input 
                          type="checkbox" 
                          className="toggle toggle-primary"
                          checked={notifications.email}
                          onChange={(e) => setNotifications({...notifications, email: e.target.checked})}
                        />
                      </label>
                      <label className="flex items-center justify-between">
                        <span className="label-text">SMS Notifications</span>
                        <input 
                          type="checkbox" 
                          className="toggle toggle-primary"
                          checked={notifications.sms}
                          onChange={(e) => setNotifications({...notifications, sms: e.target.checked})}
                        />
                      </label>
                      <label className="flex items-center justify-between">
                        <span className="label-text">Push Notifications</span>
                        <input 
                          type="checkbox" 
                          className="toggle toggle-primary"
                          checked={notifications.push}
                          onChange={(e) => setNotifications({...notifications, push: e.target.checked})}
                        />
                      </label>
                    </div>
                  </div>
                  
                  <div className="divider"></div>
                  
                  <div>
                    <h3 className="font-medium mb-3">Notification Types</h3>
                    <div className="space-y-3">
                      <label className="flex items-center justify-between">
                        <div>
                          <span className="label-text">Bill Reminders</span>
                          <span className="label-text-alt text-base-content/60 block">
                            Get notified before bills are due
                          </span>
                        </div>
                        <input 
                          type="checkbox" 
                          className="toggle toggle-primary"
                          checked={notifications.billReminders}
                          onChange={(e) => setNotifications({...notifications, billReminders: e.target.checked})}
                        />
                      </label>
                      <label className="flex items-center justify-between">
                        <div>
                          <span className="label-text">Budget Alerts</span>
                          <span className="label-text-alt text-base-content/60 block">
                            Alert when approaching budget limits
                          </span>
                        </div>
                        <input 
                          type="checkbox" 
                          className="toggle toggle-primary"
                          checked={notifications.budgetAlerts}
                          onChange={(e) => setNotifications({...notifications, budgetAlerts: e.target.checked})}
                        />
                      </label>
                      <label className="flex items-center justify-between">
                        <div>
                          <span className="label-text">Weekly Reports</span>
                          <span className="label-text-alt text-base-content/60 block">
                            Receive weekly spending summaries
                          </span>
                        </div>
                        <input 
                          type="checkbox" 
                          className="toggle toggle-primary"
                          checked={notifications.weeklyReport}
                          onChange={(e) => setNotifications({...notifications, weeklyReport: e.target.checked})}
                        />
                      </label>
                    </div>
                  </div>
                  
                  <button className="btn btn-primary">Save Preferences</button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-4">
              <div className="card bg-base-100 shadow-sm border border-base-200">
                <div className="card-body">
                  <h2 className="card-title text-lg mb-4">Security Settings</h2>
                  
                  <div className="space-y-4">
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text">Current Password</span>
                      </label>
                      <input type="password" className="input input-bordered" />
                    </div>
                    
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text">New Password</span>
                      </label>
                      <input type="password" className="input input-bordered" />
                    </div>
                    
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text">Confirm New Password</span>
                      </label>
                      <input type="password" className="input input-bordered" />
                    </div>
                    
                    <button className="btn btn-primary">Update Password</button>
                  </div>
                </div>
              </div>
              
              <div className="card bg-base-100 shadow-sm border border-base-200">
                <div className="card-body">
                  <h3 className="font-medium mb-3">Two-Factor Authentication</h3>
                  <p className="text-base-content/60 mb-4">
                    Add an extra layer of security to your account
                  </p>
                  <button className="btn btn-outline">Enable 2FA</button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'data' && (
            <div className="space-y-4">
              <div className="card bg-base-100 shadow-sm border border-base-200">
                <div className="card-body">
                  <h2 className="card-title text-lg mb-4">Export Data</h2>
                  <p className="text-base-content/60 mb-4">
                    Download your financial data in various formats
                  </p>
                  
                  <div className="space-y-3">
                    <button className="btn btn-outline w-full justify-start">
                      <Download className="h-4 w-4" />
                      Export Transactions (CSV)
                    </button>
                    <button className="btn btn-outline w-full justify-start">
                      <Download className="h-4 w-4" />
                      Export Budget Report (PDF)
                    </button>
                    <button className="btn btn-outline w-full justify-start">
                      <Download className="h-4 w-4" />
                      Export All Data (JSON)
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="card bg-base-100 shadow-sm border border-base-200 border-error">
                <div className="card-body">
                  <h3 className="font-medium text-error mb-3">Danger Zone</h3>
                  <p className="text-base-content/60 mb-4">
                    Permanently delete your account and all associated data
                  </p>
                  <button className="btn btn-error btn-outline">Delete Account</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

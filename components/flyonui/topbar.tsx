'use client'

import { Bell, Search, Sun, Moon, User } from 'lucide-react'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export function Topbar() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [user, setUser] = useState<any>(null)
  const [notifications, setNotifications] = useState(0)
  const supabase = createClient()

  useEffect(() => {
    // Get current theme
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' || 'light'
    setTheme(savedTheme)
    document.documentElement.classList.toggle('dark', savedTheme === 'dark')

    // Get user
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
    })

    // Get unread notifications count
    const fetchNotifications = async () => {
      const { data } = await supabase
        .from('notifications')
        .select('id')
        .eq('read', false)
      
      setNotifications(data?.length || 0)
    }
    fetchNotifications()
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.classList.toggle('dark', newTheme === 'dark')
  }

  return (
    <header className="sticky top-0 z-30 bg-base-100 border-b border-base-200">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Search */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-base-content/50" />
            <input
              type="text"
              placeholder="Search transactions..."
              className="input input-bordered input-sm w-full pl-10"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 ml-4">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="btn btn-ghost btn-square btn-sm"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </button>

          {/* Notifications */}
          <div className="indicator">
            {notifications > 0 && (
              <span className="indicator-item badge badge-primary badge-xs">
                {notifications}
              </span>
            )}
            <button className="btn btn-ghost btn-square btn-sm">
              <Bell className="h-5 w-5" />
            </button>
          </div>

          {/* User menu */}
          <div className="dropdown dropdown-end">
            <button className="btn btn-ghost btn-circle avatar">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-4 w-4 text-primary" />
              </div>
            </button>
            <ul className="dropdown-menu dropdown-menu-bottom-end mt-3 z-[1] p-2 shadow-lg bg-base-100 rounded-box w-52">
              <li className="menu-title px-3 py-2">
                <span className="text-xs text-base-content/60">
                  {user?.email || 'Loading...'}
                </span>
              </li>
              <li>
                <a className="menu-item">Profile</a>
              </li>
              <li>
                <a className="menu-item">Preferences</a>
              </li>
              <li className="menu-divider"></li>
              <li>
                <a className="menu-item text-error">Sign Out</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  )
}

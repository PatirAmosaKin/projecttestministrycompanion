import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  Home,
  Clock,
  Users,
  BookOpen,
  FileText,
  Bell,
  LogOut,
  Menu,
  X
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const navigation = [
  { name: 'Dashboard', icon: Home, path: '/' },
  { name: 'Ministry Time', icon: Clock, path: '/ministry-time' },
  { name: 'Return Visits', icon: Users, path: '/return-visits' },
  { name: 'Bible Studies', icon: BookOpen, path: '/bible-studies' },
  { name: 'Monthly Report', icon: FileText, path: '/monthly-report' },
  { name: 'Reminders', icon: Bell, path: '/reminders' },
];

export default function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { signOut } = useAuth();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-20">
        <div className="flex items-center justify-between p-4">
          <h1 className="text-xl font-bold text-gray-900">Ministry Companion</h1>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div className="lg:flex">
        <aside
          className={`
            fixed inset-y-0 left-0 z-10 w-72 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out
            lg:translate-x-0 lg:static
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          `}
        >
          <div className="flex flex-col h-full">
            <div className="hidden lg:block p-6 border-b border-gray-200">
              <h1 className="text-2xl font-bold text-gray-900">Ministry Companion</h1>
            </div>

            <nav className="flex-1 p-4 space-y-2 mt-16 lg:mt-0">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`
                      w-full flex items-center gap-3 px-4 py-4 rounded-lg text-left transition-colors text-lg
                      ${isActive
                        ? 'bg-blue-50 text-blue-700 font-semibold'
                        : 'text-gray-700 hover:bg-gray-100'
                      }
                    `}
                  >
                    <Icon className="w-6 h-6" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-gray-200">
              <button
                onClick={signOut}
                className="w-full flex items-center gap-3 px-4 py-4 rounded-lg text-left text-red-600 hover:bg-red-50 transition-colors text-lg"
              >
                <LogOut className="w-6 h-6" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </aside>

        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-0 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <main className="flex-1 lg:ml-0 mt-16 lg:mt-0">
          <div className="max-w-7xl mx-auto p-4 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

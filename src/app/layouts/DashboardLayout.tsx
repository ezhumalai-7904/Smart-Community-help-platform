import { Outlet, Link, useLocation } from 'react-router';
import { Sidebar } from '../components/Sidebar';
import { Bell, MapPin, ChevronDown, Menu, LayoutDashboard, PlusCircle, User as UserIcon, LogOut, Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '../components/ui/sheet';
import { motion } from 'motion/react';

export const DashboardLayout: React.FC = () => {
  const { user, selectedCity, isDarkMode, toggleDarkMode, logout } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: PlusCircle, label: 'Create Request', path: '/create-request' },
    { icon: Bell, label: 'Notifications', path: '/notifications' },
    { icon: UserIcon, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Sidebar />

      <div className="md:ml-64">
        {/* Top Bar */}
        <div className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between px-4 md:px-6 py-3">
            {/* Mobile Menu & City Info */}
            <div className="flex items-center space-x-3">
              {/* Mobile Menu Button */}
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  <Menu className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </SheetTrigger>
                <SheetContent side="left" className="w-60 p-0 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800">
                  <div className="flex flex-col h-full">
                    {/* Logo */}
                    <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-800">
                      <Link to="/" className="flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
                        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                          <span className="text-white font-bold text-sm">SC</span>
                        </div>
                        <span className="font-semibold text-gray-900 dark:text-white text-sm">
                          SmartCommunity
                        </span>
                      </Link>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 p-3 space-y-1">
                      {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                          <Link key={item.path} to={item.path} onClick={() => setIsMobileMenuOpen(false)}>
                            <div
                              className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all text-sm ${
                                isActive
                                  ? 'bg-blue-600 text-white'
                                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                              }`}
                            >
                              <item.icon className="w-4 h-4" />
                              <span className="font-medium">{item.label}</span>
                            </div>
                          </Link>
                        );
                      })}
                    </nav>

                    {/* Bottom Actions */}
                    <div className="p-3 border-t border-gray-200 dark:border-gray-800 space-y-1">
                      <button
                        onClick={() => { toggleDarkMode(); setIsMobileMenuOpen(false); }}
                        className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all text-sm"
                      >
                        {isDarkMode ? (
                          <><Sun className="w-4 h-4" /><span className="font-medium">Light Mode</span></>
                        ) : (
                          <><Moon className="w-4 h-4" /><span className="font-medium">Dark Mode</span></>
                        )}
                      </button>
                      <Link to="/" onClick={() => { logout(); setIsMobileMenuOpen(false); }}>
                        <div className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all text-sm">
                          <LogOut className="w-4 h-4" />
                          <span className="font-medium">Logout</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>

              {/* City Info */}
              <div className="flex items-center space-x-1.5">
                <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block leading-none">City</p>
                  <p className="font-medium text-gray-900 dark:text-white text-sm">{selectedCity.name}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative">
                <Bell className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
              </button>

              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                aria-label="Toggle theme"
              >
                {isDarkMode ? (
                  <Sun className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                ) : (
                  <Moon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                )}
              </button>

              <div className="flex items-center space-x-2 px-2 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer">
                <Avatar className="w-7 h-7">
                  <AvatarImage src={user?.avatar} alt={user?.name} />
                  <AvatarFallback className="bg-blue-600 text-white text-xs font-semibold">
                    {user?.name?.charAt(0) || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden sm:block">
                  <p className="font-medium text-gray-900 dark:text-white text-xs leading-none">{user?.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{user?.role}</p>
                </div>
                <ChevronDown className="w-3 h-3 text-gray-500 dark:text-gray-400 hidden sm:block" />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <main className="p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
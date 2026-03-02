import { Link } from 'react-router';
import { Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Button } from './ui/button';

export const Navbar: React.FC = () => {
  const { isDarkMode, toggleDarkMode, isAuthenticated } = useApp();

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-800"
    >

      <div className="w-full px-10">
        <div className="flex justify-between items-center h-14">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-semibold text-sm">SC</span>
            </div>
            <span className="font-semibold text-gray-900 dark:text-white text-sm tracking-tight">
              SmartCommunity
            </span>
          </Link>

          {/* Right Actions */}
          <div className="flex items-center space-x-2">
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

            {!isAuthenticated && (
              <>
                <Link to="/auth">
                  <Button variant="ghost" size="sm" className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                    Login
                  </Button>
                </Link>
                <Link to="/auth">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4">
                    Get Started
                  </Button>
                </Link>
              </>
            )}

            {isAuthenticated && (
              <Link to="/dashboard">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4">
                  Dashboard
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

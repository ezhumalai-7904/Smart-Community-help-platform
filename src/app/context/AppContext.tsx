import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUser, cities } from '../data/mockData';
import type { User, City } from '../data/mockData';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  selectedCity: City;
  setSelectedCity: (city: City) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  isAuthenticated: boolean;
  login: (email: string, password: string, city: string) => void;
  logout: () => void;
  stats: {
    activeRequests: number;
    volunteersOnline: number;
    citiesCovered: number;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [selectedCity, setSelectedCity] = useState<City>(cities[0]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const login = (email: string, password: string, city: string) => {
    // Mock login - in production this would call an API
    const selectedCityData = cities.find(c => c.name === city) || cities[0];
    setUser({ ...mockUser, email, city });
    setSelectedCity(selectedCityData);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  const stats = {
    activeRequests: cities.reduce((sum, city) => sum + city.activeRequests, 0),
    volunteersOnline: cities.reduce((sum, city) => sum + city.volunteers, 0),
    citiesCovered: cities.length,
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        selectedCity,
        setSelectedCity,
        isDarkMode,
        toggleDarkMode,
        isAuthenticated,
        login,
        logout,
        stats,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

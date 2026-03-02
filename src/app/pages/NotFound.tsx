import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center"
      >
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, type: 'spring' }}
          className="text-8xl font-bold text-blue-600 mb-4 select-none"
        >
          404
        </motion.div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          Page Not Found
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-7 max-w-xs mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex gap-3 justify-center">
          <Link to="/">
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
              <Home className="w-4 h-4 mr-1.5" />
              Go Home
            </Button>
          </Link>
          <Button variant="outline" size="sm" onClick={() => window.history.back()} className="border-gray-200 dark:border-gray-700">
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            Go Back
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

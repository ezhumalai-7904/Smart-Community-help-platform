import { motion } from 'motion/react';
import { Bell, CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

const notifications = [
  {
    id: '1',
    type: 'success',
    title: 'Request Accepted',
    description: 'John Doe accepted your blood donation request',
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    read: false,
  },
  {
    id: '2',
    type: 'info',
    title: 'New Volunteer Nearby',
    description: '5 new volunteers joined in your city',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    read: false,
  },
  {
    id: '3',
    type: 'warning',
    title: 'Request Update',
    description: 'Your food assistance request needs more details',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
    read: true,
  },
  {
    id: '4',
    type: 'success',
    title: 'Help Completed',
    description: 'Emergency medical transport was successfully completed',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    read: true,
  },
];

const iconConfig = {
  success: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-900/20' },
  warning: { icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
  info: { icon: Info, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
};

export const Notifications: React.FC = () => {
  const getTimeAgo = (date: Date): string => {
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Notifications
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Stay updated with your community activities
          </p>
        </div>
        <Button variant="outline" size="sm" className="text-xs h-8">
          Mark all as read
        </Button>
      </motion.div>

      {/* Notifications List */}
      <div className="space-y-2">
        {notifications.map((notification, index) => {
          const config = iconConfig[notification.type as keyof typeof iconConfig] || iconConfig.info;
          const IconComponent = config.icon;

          return (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.07 }}
              className={`bg-white dark:bg-gray-900 border rounded-xl p-4 shadow-sm transition-all hover:shadow-md ${notification.read
                  ? 'border-gray-200 dark:border-gray-800'
                  : 'border-blue-200 dark:border-blue-800/50'
                }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start space-x-3 flex-1 min-w-0">
                  <div className={`p-2 rounded-lg shrink-0 ${config.bg}`}>
                    <IconComponent className={`w-4 h-4 ${config.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-0.5">
                      <h3 className="font-semibold text-sm text-gray-900 dark:text-white">
                        {notification.title}
                      </h3>
                      {!notification.read && (
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full shrink-0" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1 leading-snug">
                      {notification.description}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500">
                      {getTimeAgo(notification.timestamp)}
                    </p>
                  </div>
                </div>
                <button className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors shrink-0">
                  <X className="w-3.5 h-3.5 text-gray-400" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

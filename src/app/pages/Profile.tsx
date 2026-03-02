import { motion } from 'motion/react';
import { Award, TrendingUp, Heart, Calendar, Shield, Star } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { useApp } from '../context/AppContext';
import { activityTimeline, mockUser } from '../data/mockData';

export const Profile: React.FC = () => {
  const { user: contextUser } = useApp();
  const user = contextUser ?? mockUser;

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          My Profile
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
          View your community impact and activity
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="lg:col-span-1"
        >
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 shadow-sm text-center">
            <Avatar className="w-20 h-20 mx-auto mb-3 ring-2 ring-blue-100 dark:ring-blue-900">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="bg-blue-600 text-white text-2xl font-bold">
                {user.name.charAt(0)}
              </AvatarFallback>
            </Avatar>

            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-0.5">
              {user.name}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{user.email}</p>

            <Badge className="mb-4 bg-blue-600 text-white border-0 text-xs px-2.5 py-1">
              <Award className="w-3 h-3 mr-1" />
              {user.badge}
            </Badge>

            <div className="space-y-3 text-left">
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs text-gray-500 dark:text-gray-400">Trust Score</span>
                  <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                    {user.trustScore}%
                  </span>
                </div>
                <Progress value={user.trustScore} className="h-1.5" />
              </div>

              <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-center space-x-1.5 text-gray-500 dark:text-gray-400">
                  <Shield className="w-3.5 h-3.5 text-blue-600" />
                  <span className="text-xs">Verified Member</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats & Activity */}
        <div className="lg:col-span-2 space-y-5">
          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 uppercase tracking-wider text-gray-500">
              Community Impact
            </h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg bg-red-50 dark:bg-red-900/20">
                    <Heart className="w-4 h-4 text-red-500" />
                  </div>
                  <TrendingUp className="w-3.5 h-3.5 text-green-500" />
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mb-0.5">
                  {user.helpedCount}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">People Helped</p>
              </div>

              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                    <Calendar className="w-4 h-4 text-blue-600" />
                  </div>
                  <TrendingUp className="w-3.5 h-3.5 text-green-500" />
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mb-0.5">
                  {user.requestsCreated}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Requests Created</p>
              </div>

              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-900/20">
                    <Star className="w-4 h-4 text-amber-500" />
                  </div>
                  <TrendingUp className="w-3.5 h-3.5 text-green-500" />
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mb-0.5">
                  4.8
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Average Rating</p>
              </div>
            </div>
          </motion.div>

          {/* Activity Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 shadow-sm"
          >
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
              Recent Activity
            </h3>

            <div className="space-y-4">
              {activityTimeline.map((activity, index) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.08 }}
                  className="flex items-start space-x-3"
                >
                  <div className="relative shrink-0">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${activity.type === 'helped'
                        ? 'bg-green-100 dark:bg-green-900/30'
                        : activity.type === 'badge'
                          ? 'bg-amber-100 dark:bg-amber-900/30'
                          : 'bg-blue-100 dark:bg-blue-900/30'
                        }`}
                    >
                      {activity.type === 'helped' && (
                        <Heart className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
                      )}
                      {activity.type === 'badge' && (
                        <Award className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      )}
                      {activity.type === 'created' && (
                        <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      )}
                    </div>
                    {index < activityTimeline.length - 1 && (
                      <div className="absolute top-8 left-4 w-px h-8 bg-gray-100 dark:bg-gray-800" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0 pt-0.5">
                    <p className="text-sm text-gray-900 dark:text-white font-medium leading-snug">
                      {activity.description}
                    </p>
                    <div className="flex items-center space-x-2 mt-1">
                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        {getTimeAgo(activity.timestamp)}
                      </p>
                      <span className="text-xs text-green-600 dark:text-green-400 font-medium bg-green-50 dark:bg-green-900/20 px-1.5 py-0.5 rounded">
                        +{activity.points} pts
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Badges Section */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 shadow-sm"
          >
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
              Achievements
            </h3>

            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {[
                { name: 'First Help', icon: '🌟', unlocked: true },
                { name: 'Helper Hero', icon: '🦸', unlocked: true },
                { name: 'Community Star', icon: '⭐', unlocked: true },
                { name: 'Guardian', icon: '🛡️', unlocked: true },
                { name: 'Life Saver', icon: '❤️', unlocked: false },
                { name: 'Legend', icon: '👑', unlocked: false },
              ].map((badge, index) => (
                <motion.div
                  key={index}
                  whileHover={badge.unlocked ? { scale: 1.04 } : {}}
                  className={`p-3 rounded-xl text-center transition-all ${badge.unlocked
                    ? 'bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800/50'
                    : 'bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 opacity-40'
                    }`}
                >
                  <div className="text-2xl mb-1">{badge.icon}</div>
                  <p className="text-xs font-medium text-gray-700 dark:text-gray-300 leading-tight">
                    {badge.name}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

function getTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

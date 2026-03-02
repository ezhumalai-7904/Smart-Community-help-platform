import { motion } from 'motion/react';
import { Droplet, UtensilsCrossed, Ambulance, Home, Heart, Package, MapPin, Clock, User } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';



interface Request {
  id: number;
  title: string;
  description: string;
  location: string;
  priority: 'HIGH' | 'LOW' | 'MEDIUM';
  status: 'PENDING' | 'ACCEPTED' | 'COMPLETED';
  createdAt: string;
  type?: string;
  isEmergency?: boolean;
  userName?: string;
  userScore?: number;
}


interface RequestCardProps {
  request: any;
  onAccept?: (id: number) => void;
  onComplete?: (id: number) => void;
  onInfo?: (id: number) => void;
}


const iconMap = {
  blood: Droplet,
  food: UtensilsCrossed,
  ambulance: Ambulance,
  shelter: Home,
  medical: Heart,
  other: Package,
};

const iconBg = {
  blood: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400',
  food: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
  ambulance: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
  shelter: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
  medical: 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400',
  other: 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400',
};

const priorityColors = {
  high: 'bg-red-50 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800',
  medium: 'bg-amber-50 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800',
  low: 'bg-green-50 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800',
};

const statusColors = {
  pending: 'bg-blue-50 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800',
  accepted: 'bg-purple-50 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-800',
  completed: 'bg-green-50 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800',
};

const getTimeAgo = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();

  const diff = now.getTime() - date.getTime();

  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);

  if (minutes < 60) return `${minutes} mins ago`;
  if (hours < 24) return `${hours} hrs ago`;

  return date.toLocaleDateString();
};

export const RequestCard: React.FC<RequestCardProps> = ({ request, onAccept, onComplete, onInfo }) => {
  const Icon = iconMap[request.type as keyof typeof iconMap] || Package;
  const timeAgo = getTimeAgo(request.createdAt);


  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className="relative overflow-hidden rounded-xl p-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-all"
    >
      {request.isEmergency && request.priority.toLowerCase() === 'high' && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-red-500" />
      )}

      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start space-x-3">
          <div className={`p-2 rounded-lg shrink-0 ${iconBg[request.type as keyof typeof iconBg]}`}>
            <Icon className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-sm text-gray-900 dark:text-white mb-0.5 truncate">
              {request.title}
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">
              {request.description}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3">
        <Badge className={`text-xs ${priorityColors[request.priority.toLowerCase() as keyof typeof priorityColors]}`}>
          {request.priority}
        </Badge>
        <Badge className={`text-xs ${statusColors[request.status.toLowerCase() as keyof typeof statusColors]}`}>
          {request.status}
        </Badge>
        {request.isEmergency && (
          <Badge className="text-xs bg-red-50 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800">
            Emergency
          </Badge>
        )}
      </div>

      <div className="space-y-1.5 mb-3 text-xs text-gray-500 dark:text-gray-400">
        <div className="flex items-center space-x-1.5">
          <MapPin className="w-3 h-3 shrink-0" />
          <span className="truncate">{request.location}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5">
            <Clock className="w-3 h-3 shrink-0" />
            <span>{timeAgo}</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <User className="w-3 h-3 shrink-0" />
            <span>{request.userName}</span>
            <span className="text-blue-600 dark:text-blue-400 font-medium">
              {request.userScore}%
            </span>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mt-2">

        {/* INFO BUTTON */}
        <Button
          variant="outline"
          className="flex-1 h-8 text-xs"
          onClick={() => onInfo?.(request.id)}
        >
          Info
        </Button>

        {/* ACCEPT BUTTON */}
        {request.status.toLowerCase() === "pending" && onAccept && (
          <Button
            onClick={() => onAccept(request.id)}
            className="flex-1 h-8 text-xs bg-blue-600 hover:bg-blue-700 text-white"
            size="sm"
          >
            Accept Request
          </Button>
        )}

        {/* COMPLETE BUTTON */}
        {request.status?.toLowerCase() === "accepted" && (
          <Button
            onClick={() => onComplete?.(request.id)}
            className="flex-1 h-8 text-xs bg-green-600 hover:bg-green-700 text-white"
            size="sm"
          >
            Mark Completed
          </Button>
        )}

      </div>
    </motion.div>
  );
};


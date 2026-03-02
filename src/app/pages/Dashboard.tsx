import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Activity, Users, CheckCircle, AlertCircle } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { StatsCard } from '../components/StatsCard';
import { RequestCard } from '../components/RequestCard';
import { mockRequests } from '../data/mockData';
import { toast } from 'sonner';
import { useNavigate } from "react-router";


export const Dashboard: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [requests, setRequests] = useState<any[]>([]);
  const [tab, setTab] = useState<'active' | 'completed'>('active');

  const navigate = useNavigate();

  const handleInfo = (id: number) => {
    navigate(`/request/${id}`);
  };


  const acceptedRequests = requests.filter(
    (r) => r.status?.toLowerCase() === "accepted"
  );


  const highPriorityRequests = requests.filter(
    (r) => r.priority?.toLowerCase() === "high"
  );

  const mediumPriorityRequests = requests.filter(
    (r) => r.priority?.toLowerCase() === "medium"
  );

  const lowPriorityRequests = requests.filter(
    (r) => r.priority?.toLowerCase() === "low"
  );

  const bloodRequests = requests.filter(
    (r) => r.type?.toLowerCase() === "blood"
  );

  const foodRequests = requests.filter(
    (r) => r.type?.toLowerCase() === "food"
  );

  const ambulanceRequests = requests.filter(
    (r) => r.type?.toLowerCase() === "ambulance"
  );

  const shelterRequests = requests.filter(
    (r) => r.type?.toLowerCase() === "shelter"
  );

  const medicalRequests = requests.filter(
    (r) => r.type?.toLowerCase() === "medical"
  );

  const otherRequests = requests.filter(
    (r) => r.type?.toLowerCase() === "other"
  );

  useEffect(() => {
    fetch('https://smart-community-backend-b5ez.onrender.com/api/requests')
      .then(res => res.json())
      .then(data => {
        console.log("Backend Requests:", data);
        setRequests(data);
      })
      .catch(err => console.error("Error fetching requests:", err));
  }, []);


  const filteredRequests = requests.filter((request) => {
    const matchesSearch = request.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = priorityFilter === 'all' || request.priority === priorityFilter;
    const matchesType = typeFilter === 'all' || request.type === typeFilter;
    return matchesSearch && matchesPriority && matchesType;
  });

  const activeRequests = filteredRequests.filter(
    (r) => r.status?.toLowerCase() !== "completed"
  );

  const completedRequests = filteredRequests.filter(
    (r) => r.status?.toLowerCase() === "completed"
  );
  const stats = {
    total: requests.length,
    highPriority: requests.filter(r => r.priority?.toLowerCase() === 'high').length,
    completed: requests.filter(r => r.status?.toLowerCase() === 'completed').length,
    pending: requests.filter(r => r.status?.toLowerCase() === 'pending').length,
  };



  const handleAcceptRequest = async (id: number) => {
    await fetch(`https://smart-community-backend-b5ez.onrender.com/api/requests/${id}/accept`, {
      method: "PUT"
    });

    toast.success("Request accepted successfully!");

    setRequests(prev =>
      prev.map(req =>
        req.id === id ? { ...req, status: "accepted" } : req
      )
    );
  };

  const handleCompleteRequest = async (id: number) => {
    await fetch(`https://smart-community-backend-b5ez.onrender.com/api/requests/${id}/complete`, {
      method: "PUT"
    });

    toast.success("Request marked as completed!");
    setRequests(prev =>
      prev.map(req =>
        req.id === id ? { ...req, status: "completed" } : req
      )
    );

  };
  return (
    <div className="space-y-5">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          City Dashboard
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
          Monitor and respond to community emergency requests in real-time
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Requests"
          value={stats.total}
          icon={Activity}
          color="bg-blue-600"
          trend="+12% from last week"
          delay={0}
        />
        <StatsCard
          title="High Priority"
          value={stats.highPriority}
          icon={AlertCircle}
          color="bg-red-500"
          trend="3 need immediate attention"
          delay={0.05}
        />
        <StatsCard
          title="Completed"
          value={stats.completed}
          icon={CheckCircle}
          color="bg-green-600"
          trend="+8% completion rate"
          delay={0.1}
        />
        <StatsCard
          title="Active Volunteers"
          value="156"
          icon={Users}
          color="bg-violet-600"
          trend="23 online now"
          delay={0.15}
        />
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 shadow-sm"
      >
        <div className="flex flex-col md:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search requests..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-sm bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700"
            />
          </div>
          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-full md:w-40 h-9 text-sm bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <Filter className="w-3.5 h-3.5 mr-2 text-gray-400" />
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priorities</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-full md:w-40 h-9 text-sm bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="blood">Blood</SelectItem>
              <SelectItem value="food">Food</SelectItem>
              <SelectItem value="ambulance">Ambulance</SelectItem>
              <SelectItem value="shelter">Shelter</SelectItem>
              <SelectItem value="medical">Medical</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex gap-3 mb-4">
            <button
              onClick={() => setTab("active")}
              className={`px-4 py-2 rounded-lg text-sm ${tab === "active"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 dark:bg-gray-800"
                }`}
            >
              Active Requests
            </button>

            <button
              onClick={() => setTab("completed")}
              className={`px-4 py-2 rounded-lg text-sm ${tab === "completed"
                ? "bg-green-600 text-white"
                : "bg-gray-200 dark:bg-gray-800"
                }`}
            >
              Completed Requests
            </button>
          </div>
        </div>
      </motion.div>

      {/* Requests Grid */}
      <div>
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setTab('active')}
            className={`px-4 py-2 rounded-lg text-sm ${tab === 'active'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 dark:bg-gray-800'
              }`}
          >
            Active Requests
          </button>

          <button
            onClick={() => setTab('completed')}
            className={`px-4 py-2 rounded-lg text-sm ${tab === 'completed'
              ? 'bg-green-600 text-white'
              : 'bg-gray-200 dark:bg-gray-800'
              }`}
          >
            Completed Requests
          </button>
        </div>

      </div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white">
          Active Requests
          <span className="ml-2 text-sm font-normal text-gray-400">({activeRequests.length})</span>
        </h2>
      </div>

      {activeRequests.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-10 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl"
        >
          <p className="text-gray-500 dark:text-gray-400 text-sm">No requests found</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {(tab === 'active' ? activeRequests : completedRequests).map((request, index) => (
            <motion.div
              key={request.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.04 }}
            >
              <RequestCard request={request} onAccept={handleAcceptRequest} onComplete={handleCompleteRequest} onInfo={handleInfo} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

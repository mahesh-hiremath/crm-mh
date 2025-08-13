import React from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Building2,
  Users,
  Target,
  CheckSquare,
  DollarSign,
  TrendingDown,
  Activity
} from 'lucide-react';
import { useAuthStore } from '../store/auth';
import { en } from '../locales/en';

const statsData = [
  {
    title: en.dashboard.totalRevenue,
    value: '$127,589',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
    color: 'bg-green-500'
  },
  {
    title: en.dashboard.totalCompanies,
    value: '89',
    change: '+3',
    trend: 'up',
    icon: Building2,
    color: 'bg-blue-500'
  },
  {
    title: en.dashboard.totalContacts,
    value: '234',
    change: '+12',
    trend: 'up',
    icon: Users,
    color: 'bg-purple-500'
  },
  {
    title: en.dashboard.activeLeads,
    value: '47',
    change: '-2',
    trend: 'down',
    icon: Target,
    color: 'bg-orange-500'
  },
  {
    title: en.dashboard.tasksToday,
    value: '8',
    change: '+1',
    trend: 'up',
    icon: CheckSquare,
    color: 'bg-cyan-500'
  },
  {
    title: en.dashboard.conversionRate,
    value: '24.8%',
    change: '+2.1%',
    trend: 'up',
    icon: TrendingUp,
    color: 'bg-emerald-500'
  }
];

const recentActivities = [
  {
    id: '1',
    type: 'lead',
    title: 'New lead created',
    description: 'TechCorp Solutions - $75,000 potential',
    time: '2 minutes ago',
    user: 'John Smith'
  },
  {
    id: '2',
    type: 'task',
    title: 'Task completed',
    description: 'Follow up call with Healthcare Innovations',
    time: '15 minutes ago',
    user: 'Sarah Johnson'
  },
  {
    id: '3',
    type: 'deal',
    title: 'Deal moved to proposal',
    description: 'Financial Services Group - $120,000',
    time: '1 hour ago',
    user: 'Michael Brown'
  },
  {
    id: '4',
    type: 'company',
    title: 'Company updated',
    description: 'Added new contact information for TechCorp',
    time: '2 hours ago',
    user: 'John Smith'
  }
];

const StatCard: React.FC<{ stat: typeof statsData[0]; index: number }> = ({ stat, index }) => {
  const IconComponent = stat.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -2 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-200"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className={`${stat.color} p-3 rounded-lg`}>
            <IconComponent className="h-6 w-6 text-white" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
              {stat.title}
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {stat.value}
            </p>
          </div>
        </div>
        <div className={`flex items-center space-x-1 ${
          stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
        }`}>
          {stat.trend === 'up' ? (
            <TrendingUp className="h-4 w-4" />
          ) : (
            <TrendingDown className="h-4 w-4" />
          )}
          <span className="text-sm font-medium">{stat.change}</span>
        </div>
      </div>
    </motion.div>
  );
};

export const Dashboard: React.FC = () => {
  const { user } = useAuthStore();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-gray-900 dark:text-gray-100"
        >
          {en.dashboard.welcomeMessage}, {user?.firstName}! 👋
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-gray-600 dark:text-gray-400 mt-2"
        >
          Here's what's happening with your business today.
        </motion.p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statsData.map((stat, index) => (
          <StatCard key={stat.title} stat={stat} index={index} />
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            {en.dashboard.revenueChart}
          </h3>
          <div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
            Chart placeholder - Implementation with Recharts
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            {en.dashboard.recentActivity}
          </h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-start space-x-3"
              >
                <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {activity.title}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {activity.description}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                    {activity.time} • {activity.user}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Leads Pipeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          {en.dashboard.leadsChart}
        </h3>
        <div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
          Kanban board placeholder - Shows leads by stage
        </div>
      </motion.div>
    </div>
  );
};
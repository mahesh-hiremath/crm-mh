import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  Users,
  TrendingUp,
  Briefcase,
  CheckSquare,
  FileText,
  FolderOpen,
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { brand } from '../../theme/brand';
import { en } from '../../locales/en';
import { cn } from '../../utils/cn';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const navigation = [
  { name: en.nav.dashboard, href: '/', icon: LayoutDashboard },
  { name: en.nav.companies, href: '/companies', icon: Building2 },
  { name: en.nav.contacts, href: '/contacts', icon: Users },
  { name: en.nav.leads, href: '/leads', icon: TrendingUp },
  { name: en.nav.deals, href: '/deals', icon: Briefcase },
  { name: en.nav.tasks, href: '/tasks', icon: CheckSquare },
  { name: en.nav.notes, href: '/notes', icon: FileText },
  { name: en.nav.files, href: '/files', icon: FolderOpen },
];

export const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, onToggle }) => {
  return (
    <motion.div
      animate={{ width: isCollapsed ? 64 : 256 }}
      className="flex flex-col bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 h-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <motion.div
          animate={{ opacity: isCollapsed ? 0 : 1 }}
          className="flex items-center space-x-3"
        >
          <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">S</span>
          </div>
          {!isCollapsed && (
            <div>
              <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                {brand.name}
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {brand.tagline}
              </p>
            </div>
          )}
        </motion.div>
        
        <button
          onClick={onToggle}
          className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4 text-gray-500" />
          ) : (
            <ChevronLeft className="h-4 w-4 text-gray-500" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              cn(
                'group flex items-center px-2 py-2 text-sm font-medium rounded-lg transition-colors',
                isActive
                  ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
              )
            }
          >
            <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {item.name}
              </motion.span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Settings */}
      <div className="p-2 border-t border-gray-200 dark:border-gray-700">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            cn(
              'group flex items-center px-2 py-2 text-sm font-medium rounded-lg transition-colors',
              isActive
                ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
            )
          }
        >
          <Settings className="mr-3 h-5 w-5 flex-shrink-0" />
          {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {en.common.settings}
            </motion.span>
          )}
        </NavLink>
      </div>
    </motion.div>
  );
};
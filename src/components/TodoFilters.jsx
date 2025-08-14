import React from 'react';
import { Search, SaveAll as All, Clock, CheckCircle } from 'lucide-react';

export const TodoFilters = ({ filter, searchQuery, onFilterChange, onSearchChange, stats }) => {
  const filters = [
    { key: 'all', label: 'All Tasks', icon: <All className="w-4 h-4" />, count: stats.total },
    { key: 'active', label: 'Active', icon: <Clock className="w-4 h-4" />, count: stats.active },
    { key: 'completed', label: 'Completed', icon: <CheckCircle className="w-4 h-4" />, count: stats.completed },
  ];

  return (
    <div className="mb-6 space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tasks..."
          className="w-full bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl pl-10 pr-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200"
        />
      </div>

      {/* Filter Buttons */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {filters.map(({ key, label, icon, count }) => (
          <button
            key={key}
            onClick={() => onFilterChange(key)}
            className={`flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-1 sm:gap-2 px-3 py-3 rounded-xl transition-all duration-200 transform hover:scale-105 ${
              filter === key
                ? 'bg-white/40 border border-white/50 shadow-lg'
                : 'bg-white/20 border border-white/30 hover:bg-white/30'
            }`}
          >
            {icon}
            <span className="font-medium text-gray-800 text-sm sm:text-base">{label}</span>
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${
              filter === key
                ? 'bg-blue-500 text-white'
                : 'bg-white/50 text-gray-600'
            }`}>
              {count}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
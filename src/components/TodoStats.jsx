import React from 'react';
import { BarChart3, Target, Trophy } from 'lucide-react';

export const TodoStats = ({ total, active, completed }) => {
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl p-4 text-center">
        <BarChart3 className="w-8 h-8 text-blue-500 mx-auto mb-2" />
        <div className="text-2xl font-bold text-gray-800">{total}</div>
        <div className="text-sm text-gray-600">Total Tasks</div>
      </div>

      <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl p-4 text-center">
        <Target className="w-8 h-8 text-orange-500 mx-auto mb-2" />
        <div className="text-2xl font-bold text-gray-800">{active}</div>
        <div className="text-sm text-gray-600">Active Tasks</div>
      </div>

      <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl p-4 text-center">
        <Trophy className="w-8 h-8 text-green-500 mx-auto mb-2" />
        <div className="text-2xl font-bold text-gray-800">{completionRate}%</div>
        <div className="text-sm text-gray-600">Completion Rate</div>
      </div>
    </div>
  );
};
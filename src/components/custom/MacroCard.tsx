'use client';

import { LucideIcon } from 'lucide-react';

interface MacroCardProps {
  label: string;
  value: string;
  unit: string;
  color: 'emerald' | 'blue' | 'orange' | 'purple';
  icon?: LucideIcon;
  progress?: number;
}

const colorClasses = {
  emerald: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    progress: 'bg-emerald-500'
  },
  blue: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    progress: 'bg-blue-500'
  },
  orange: {
    bg: 'bg-orange-50',
    text: 'text-orange-700',
    progress: 'bg-orange-500'
  },
  purple: {
    bg: 'bg-purple-50',
    text: 'text-purple-700',
    progress: 'bg-purple-500'
  }
};

export function MacroCard({ label, value, unit, color, icon: Icon, progress }: MacroCardProps) {
  const colors = colorClasses[color];

  return (
    <div className={`${colors.bg} rounded-xl p-4 transition-all duration-200 hover:shadow-md`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-600">{label}</span>
        {Icon && <Icon className={`w-4 h-4 ${colors.text}`} />}
      </div>
      
      <div className="flex items-baseline gap-1 mb-2">
        <span className={`text-2xl font-bold ${colors.text}`}>{value}</span>
        <span className="text-sm text-gray-500">{unit}</span>
      </div>

      {progress !== undefined && (
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`${colors.progress} h-2 rounded-full transition-all duration-300`}
            style={{ width: `${Math.min(100, progress)}%` }}
          />
        </div>
      )}
    </div>
  );
}
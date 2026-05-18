import React from 'react';
import EconomicCalendar from './EconomicCalendar';
import { TrendingUp } from 'lucide-react';

export default function EconomicCalendarPage() {
  return (
    <div className="flex flex-col h-full animate-fade-in">
      <div className="px-4 sm:px-6 py-4 border-b border-ink-800 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-saffron-500/10 flex items-center justify-center">
            <TrendingUp size={16} className="text-saffron-400" />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold text-ink-50">Economic Calendar</h1>
            <p className="text-ink-500 text-xs">Global economic events — US, CN, DE, GB, JP, IN</p>
          </div>
        </div>
      </div>
      <div className="flex-1 min-h-0 p-0">
        <EconomicCalendar />
      </div>
    </div>
  );
}

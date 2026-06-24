import React from 'react';
import { Activity, Users } from 'lucide-react';

export default function StatCards({ stats }: { stats: { totalInvocations: number; totalDoctors: number } }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-5 relative overflow-hidden group hover:border-blue-200 transition-colors">
        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-4 -mt-4 opacity-50 pointer-events-none" />
        <div className="p-4 bg-blue-50 text-blue-600 rounded-xl relative z-10">
          <Activity className="w-7 h-7" />
        </div>
        <div className="relative z-10">
          <p className="text-sm font-medium text-slate-500 mb-1">总调用次数</p>
          <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{stats.totalInvocations.toLocaleString()}</h3>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-5 relative overflow-hidden group hover:border-emerald-200 transition-colors">
        <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-full -mr-4 -mt-4 opacity-50 pointer-events-none" />
        <div className="p-4 bg-emerald-50 text-emerald-600 rounded-xl relative z-10">
          <Users className="w-7 h-7" />
        </div>
        <div className="relative z-10">
          <p className="text-sm font-medium text-slate-500 mb-1">医生总人数</p>
          <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{stats.totalDoctors.toLocaleString()}</h3>
        </div>
      </div>
    </div>
  );
}

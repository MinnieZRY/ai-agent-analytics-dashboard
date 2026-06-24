import React, { useState, useEffect } from 'react';
import { ChartDataPoint } from '../data';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { HelpCircle } from 'lucide-react';

export type MetricTab = 'invocationCount' | 'invocationRate' | 'usageRate' | string;

export interface ChartTabConfig {
  id: MetricTab;
  label: string;
  color: string;
  unit: string;
  tip: string;
}

interface Props {
  title: string;
  description?: string;
  titleTip?: string;
  data: ChartDataPoint[];
  tabs: ChartTabConfig[];
  hideTabs?: boolean;
}

export default function TrendChart({ title, description, titleTip, data, tabs, hideTabs }: Props) {
  const [activeTab, setActiveTab] = useState<MetricTab>(tabs[0].id);

  useEffect(() => {
    if (!tabs.find(t => t.id === activeTab)) {
      setActiveTab(tabs[0].id);
    }
  }, [tabs, activeTab]);

  const currentTab = tabs.find(t => t.id === activeTab) || tabs[0];

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <h2 className="text-lg font-semibold text-slate-800">{title}</h2>
            {titleTip && (
              <div className="relative group flex items-center cursor-help">
                <HelpCircle className="w-4 h-4 text-slate-400 hover:text-slate-500 transition-colors" />
                <div className="absolute top-1/2 -translate-y-1/2 left-full ml-2 w-max px-2.5 py-1.5 bg-slate-800 text-white text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  {titleTip}
                  <div className="absolute top-1/2 -translate-y-1/2 right-full -mr-px border-4 border-transparent border-r-slate-800"></div>
                </div>
              </div>
            )}
          </div>
          {description && <p className="text-xs text-slate-500">{description}</p>}
        </div>
        {!hideTabs && tabs.length > 1 && (
          <div className="flex bg-slate-100/80 p-1 rounded-lg border border-slate-200/60">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative group flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-slate-900 shadow-sm border border-slate-200/50'
                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
                }`}
              >
                {tab.label}
                <HelpCircle className={`w-3.5 h-3.5 ${activeTab === tab.id ? 'text-blue-500' : 'text-slate-400 opacity-70'}`} />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-2.5 py-1.5 bg-slate-800 text-white text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  {tab.tip}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-slate-800"></div>
                </div>
              </button>
            ))}
          </div>
        )}
        {!hideTabs && tabs.length === 1 && (
          <div className="flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium rounded-md bg-slate-50 text-slate-700 border border-slate-200/50 group relative cursor-default">
            {tabs[0].label}
            <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-2.5 py-1.5 bg-slate-800 text-white text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
              {tabs[0].tip}
              <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-slate-800"></div>
            </div>
          </div>
        )}
      </div>

      <div className="h-[360px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e2e8f0" />
            <XAxis 
              dataKey="date" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 13 }}
              dy={15}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 13 }}
              tickFormatter={(val: number) => `${val}${currentTab.unit === '%' ? '%' : ''}`}
              dx={-10}
            />
            <Tooltip
              contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)', padding: '12px' }}
              itemStyle={{ color: currentTab.color, fontWeight: 600, fontSize: '14px' }}
              labelStyle={{ color: '#64748b', marginBottom: '6px', fontSize: '13px' }}
              formatter={(value: number) => [`${value}${currentTab.unit}`, currentTab.label]}
              cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4' }}
            />
            <Line
              key={activeTab}
              type="monotone"
              dataKey={activeTab}
              stroke={currentTab.color}
              strokeWidth={3}
              dot={{ r: 4, fill: '#fff', strokeWidth: 2, stroke: currentTab.color }}
              activeDot={{ r: 7, strokeWidth: 0, fill: currentTab.color }}
              animationDuration={800}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

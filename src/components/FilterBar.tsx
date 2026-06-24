import React from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { depts, doctors, agentOptions } from '../data';
import MultiSelect from './MultiSelect';

export default function FilterBar({ 
  startDate, endDate, dept, doctorId, agentName,
  onStartDateChange, onEndDateChange, onDeptChange, onDoctorChange, onAgentChange 
}: { 
  startDate: string, endDate: string, dept: string[], doctorId: string[], agentName: string[],
  onStartDateChange: (val: string) => void, onEndDateChange: (val: string) => void,
  onDeptChange: (val: string[]) => void, onDoctorChange: (val: string[]) => void, onAgentChange: (val: string[]) => void
}) {
  const getFormattedDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const [localStartDate, setLocalStartDate] = React.useState(startDate);
  const [localEndDate, setLocalEndDate] = React.useState(endDate);
  const [localDept, setLocalDept] = React.useState<string[]>(dept);
  const [localDoctorId, setLocalDoctorId] = React.useState<string[]>(doctorId);
  const [localAgentName, setLocalAgentName] = React.useState<string[]>(agentName);

  React.useEffect(() => {
    setLocalStartDate(startDate);
    setLocalEndDate(endDate);
    setLocalDept(dept);
    setLocalDoctorId(doctorId);
    setLocalAgentName(agentName);
  }, [startDate, endDate, dept, doctorId, agentName]);

  const handleShortcut = (days: number) => {
    // Note: To match mock data dates which end around mid-2026, we use a fixed end date 
    // for this demo instead of Date.now(), or we can just use new Date() as standard behavior
    const end = new Date();
    const start = new Date(end);
    if (days > 1) {
      start.setDate(end.getDate() - days + 1);
    }
    const newStart = getFormattedDate(start);
    const newEnd = getFormattedDate(end);
    setLocalStartDate(newStart);
    setLocalEndDate(newEnd);
    onStartDateChange(newStart);
    onEndDateChange(newEnd);
  };

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4 items-end">
      <div className="flex flex-col gap-1.5 md:col-span-2 lg:col-span-2 xl:col-span-2">
        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">时间范围</label>
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
          <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 shrink-0 h-[38px] items-center">
            <button onClick={() => handleShortcut(1)} className="px-2.5 py-1 text-xs text-slate-600 hover:text-slate-900 font-medium transition-all hover:bg-white rounded hover:shadow-sm">今日</button>
            <button onClick={() => handleShortcut(7)} className="px-2.5 py-1 text-xs text-slate-600 hover:text-slate-900 font-medium transition-all hover:bg-white rounded hover:shadow-sm">近7天</button>
            <button onClick={() => handleShortcut(30)} className="px-2.5 py-1 text-xs text-slate-600 hover:text-slate-900 font-medium transition-all hover:bg-white rounded hover:shadow-sm">近30天</button>
          </div>
          <div className="flex items-center gap-2 flex-1 min-w-[200px]">
            <input 
              type="date" 
              value={localStartDate}
              onChange={(e) => setLocalStartDate(e.target.value)}
              className="w-full h-[38px] px-2 border border-slate-200 rounded-lg text-sm text-slate-700 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors" 
            />
            <span className="text-slate-400 text-sm shrink-0">-</span>
            <input 
              type="date" 
              value={localEndDate}
              onChange={(e) => setLocalEndDate(e.target.value)}
              className="w-full h-[38px] px-2 border border-slate-200 rounded-lg text-sm text-slate-700 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors" 
            />
          </div>
        </div>
      </div>
      
      <div className="md:col-span-1 lg:col-span-2 xl:col-span-1">
        <MultiSelect 
          label="智能体 / 工作流名称" 
          options={['全部', ...agentOptions]} 
          selected={localAgentName}
          onChange={setLocalAgentName}
          placeholder="选择名称..."
        />
      </div>

      <div className="md:col-span-1 lg:col-span-1 xl:col-span-1">
        <MultiSelect 
          label="科室名称" 
          options={['全部', ...depts]} 
          selected={localDept}
          onChange={setLocalDept}
          placeholder="选择科室..."
          clearable={false}
        />
      </div>

      <div className="md:col-span-1 lg:col-span-1 xl:col-span-1">
        <MultiSelect 
          label="医生工号" 
          options={['全部', ...doctors]} 
          selected={localDoctorId}
          onChange={setLocalDoctorId}
          placeholder="选择工号..."
          clearable={false}
        />
      </div>

      <div className="flex items-center justify-end gap-2 h-[38px] md:col-span-2 lg:col-span-4 xl:col-span-1">
        <button 
          onClick={() => {
            onStartDateChange(localStartDate);
            onEndDateChange(localEndDate);
            onDeptChange(localDept);
            onDoctorChange(localDoctorId);
            onAgentChange(localAgentName);
          }}
          className="flex h-[38px] items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-sm font-medium rounded-lg transition-colors shadow-sm">
          <Search className="w-4 h-4" />
          查询
        </button>
        <button 
          onClick={() => {
            setLocalStartDate('');
            setLocalEndDate('');
            setLocalDept(['全部']);
            setLocalDoctorId(['全部']);
            setLocalAgentName(['全部']);
            onStartDateChange('');
            onEndDateChange('');
            onDeptChange(['全部']);
            onDoctorChange(['全部']);
            onAgentChange(['全部']);
          }}
          className="flex h-[38px] items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2 text-sm font-medium rounded-lg transition-colors shadow-sm">
          <RotateCcw className="w-4 h-4" />
          重置
        </button>
      </div>
    </div>
  );
}

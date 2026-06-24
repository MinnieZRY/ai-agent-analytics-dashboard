/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import FilterBar from './components/FilterBar';
import StatCards from './components/StatCards';
import TrendChart from './components/TrendChart';
import DataTable from './components/DataTable';
import { mockTableData, generateChartData, globalStats } from './data';

export default function App() {
  const today = new Date();
  const getFormattedDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const [startDate, setStartDate] = useState(() => {
    const d = new Date(today);
    d.setDate(d.getDate() - 6);
    return getFormattedDate(d);
  });
  const [endDate, setEndDate] = useState(() => getFormattedDate(today));
  const [dept, setDept] = useState<string[]>(['全部']);
  const [doctorId, setDoctorId] = useState<string[]>(['全部']);
  const [agentName, setAgentName] = useState<string[]>(['全部']);

  const filteredData = useMemo(() => {
    return mockTableData.filter(row => {
      // 1. filter by Date range
      const rowDate = `2026-${row.date.replace('/', '-')}`;
      if (startDate && rowDate < startDate) return false;
      if (endDate && rowDate > endDate) return false;

      // 2. filter by Dept
      if (dept.length > 0 && !dept.includes('全部') && !dept.includes(row.dept)) return false;

      // 3. filter by DoctorId
      if (doctorId.length > 0 && !doctorId.includes('全部') && !doctorId.includes(row.doctorId)) return false;

      // 4. filter by AgentName
      if (agentName.length > 0 && !agentName.includes('全部')) {
        // agentName in data might have version appended like " v2"
        const nameWithoutVersion = row.name.split(' v')[0];
        if (!agentName.includes(nameWithoutVersion) && !agentName.includes(row.name)) return false;
      }

      return true;
    });
  }, [startDate, endDate, dept, doctorId, agentName]);

  const tableData = useMemo(() => {
    return filteredData.filter(row => {
      const hasAllDept = dept.length === 0 || dept.includes('全部');
      const hasAllDoctorId = doctorId.length === 0 || doctorId.includes('全部');
      const hasAllAgentName = agentName.length === 0 || agentName.includes('全部');
      
      // If all three filters are set to '全部', only show records with non-zero usageCount
      if (hasAllDept && hasAllDoctorId && hasAllAgentName && row.usageCount === 0) {
        return false;
      }
      return true;
    });
  }, [filteredData, dept, doctorId, agentName]);

  const computedStats = useMemo(() => {
    const totalInvocations = filteredData.reduce((acc, curr) => acc + curr.usageCount, 0);
    const uniqueDoctors = new Set(filteredData.map(r => r.doctorId)).size;
    return {
      totalInvocations: totalInvocations || 0,
      totalDoctors: uniqueDoctors || 0,
    };
  }, [filteredData]);

  const chartData = useMemo(() => {
    // Generate new chart data that changes when filtered data changes
    return generateChartData(startDate, endDate, 8, filteredData.length);
  }, [startDate, endDate, filteredData]);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans p-4 sm:p-8 pb-24">
      <div className="max-w-[1400px] mx-auto space-y-8">
        <header className="mb-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">AI调用统计</h1>
        </header>

        <section aria-label="Filters" className="relative z-20">
          <FilterBar 
            startDate={startDate}
            endDate={endDate}
            dept={dept}
            doctorId={doctorId}
            agentName={agentName}
            onStartDateChange={setStartDate}
            onEndDateChange={setEndDate}
            onDeptChange={setDept}
            onDoctorChange={setDoctorId}
            onAgentChange={setAgentName}
          />
        </section>

        <section aria-label="Overview Statistics" className="space-y-4 relative z-10">
          <h2 className="text-lg font-semibold text-slate-800">总览数据</h2>
          <StatCards stats={computedStats} />
        </section>

        <section aria-label="Trend Analytics" className="space-y-4 relative z-10">
          <h2 className="text-lg font-semibold text-slate-800">调用趋势</h2>
          <div className="grid grid-cols-1 gap-8">
            <TrendChart 
              title="使用率"
              titleTip="AI使用次数在实际工作中的占比"
              data={chartData} 
              hideTabs={true}
              tabs={[
                { id: 'usageRate', label: '使用率', color: '#8b5cf6', unit: '%', tip: 'AI使用频次在工作中的占比' },
              ]}
            />

            <TrendChart 
              title="引用情况"
              data={chartData} 
              tabs={[
                { id: 'invocationCount', label: '引用次数', color: '#2563eb', unit: '次', tip: '一键引用的使用次数' },
                { id: 'invocationRate', label: '引用率', color: '#10b981', unit: '%', tip: '引用次数在AI生成中的占比' },
              ]}
            />
          </div>
        </section>

        <section aria-label="Data Records Table" className="relative z-10">
          <DataTable data={tableData} currentDept={dept} currentDoctorId={doctorId} currentAgentName={agentName} />
        </section>
      </div>
    </div>
  );
}

import React, { useState, useMemo } from 'react';
import { AgentRecord } from '../data';
import { Download, ChevronLeft, ChevronRight, FileSpreadsheet, ArrowUpDown, ArrowUp, ArrowDown, Filter } from 'lucide-react';

export default function DataTable({ data, currentDept = ['全部'], currentDoctorId = ['全部'], currentAgentName = ['全部'] }: { data: AgentRecord[], currentDept?: string[], currentDoctorId?: string[], currentAgentName?: string[] }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState<{key: keyof AgentRecord, direction: 'asc' | 'desc'} | null>({ key: 'date', direction: 'desc' });

  const itemsPerPage = 8;
  const totalPages = Math.ceil(data.length / itemsPerPage);

  const handleSort = (key: keyof AgentRecord) => {
    let direction: 'asc' | 'desc' = 'desc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'desc') {
      direction = 'asc';
    }
    setSortConfig({ key, direction });
  };

  const sortedData = useMemo(() => {
    let sortableItems = [...data];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [data, sortConfig]);

  const paginatedData = sortedData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleExport = () => {
    const headers = ['时间', '科室', '医生工号', '智能体/工作流名称', '编码', '调用次数', '占比(%)'];
    
    const csvContent = [
      headers.join(','),
      ...data.map(row => {
        return [row.date, row.dept, row.doctorId, row.name, row.code, row.usageCount, row.percentage].join(',');
      })
    ].join('\n');
    
    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `智能体调用记录_导出.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      <div className="p-5 border-b border-slate-200/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white rounded-lg border border-slate-200 shadow-sm">
            <FileSpreadsheet className="w-5 h-5 text-blue-600" />
          </div>
          <h2 className="text-lg font-semibold text-slate-800 tracking-tight">调用记录</h2>
        </div>
        <button
          onClick={handleExport}
          className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-200"
        >
          <Download className="w-4 h-4" />
          导出数据
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left whitespace-nowrap">
          <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold tracking-wide cursor-pointer hover:bg-slate-100 transition-colors group select-none" onClick={() => handleSort('date')}>
                <div className="flex items-center gap-1.5">
                  <Filter className={`w-3.5 h-3.5 transition-colors ${sortConfig?.key === 'date' ? 'text-blue-600' : 'text-slate-400 group-hover:text-blue-500'}`} />
                  <span>时间</span>
                </div>
              </th>
              {currentDept && currentDept.length > 0 && !currentDept.includes('全部') && (
                <th className="px-6 py-4 font-semibold tracking-wide">科室</th>
              )}
              {currentDoctorId && currentDoctorId.length > 0 && !currentDoctorId.includes('全部') && (
                <th className="px-6 py-4 font-semibold tracking-wide">医生工号</th>
              )}
              <th className="px-6 py-4 font-semibold tracking-wide">智能体 / 工作流名称</th>
              <th className="px-6 py-4 font-semibold tracking-wide">编码</th>
              <th 
                className="px-6 py-4 text-right font-semibold tracking-wide cursor-pointer hover:bg-slate-100 transition-colors group select-none"
                onClick={() => handleSort('usageCount')}
              >
                <div className="flex items-center justify-end gap-1.5">
                  <Filter className={`w-3.5 h-3.5 transition-colors ${sortConfig?.key === 'usageCount' ? 'text-blue-600' : 'text-slate-400 group-hover:text-blue-500'}`} />
                  <span>调用次数</span>
                </div>
              </th>
              <th 
                className="px-6 py-4 text-right font-semibold tracking-wide cursor-pointer hover:bg-slate-100 transition-colors w-48 group select-none"
                onClick={() => handleSort('percentage')}
              >
                <div className="flex items-center justify-end gap-1.5">
                  <Filter className={`w-3.5 h-3.5 transition-colors ${sortConfig?.key === 'percentage' ? 'text-blue-600' : 'text-slate-400 group-hover:text-blue-500'}`} />
                  <span>占比(%)</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {paginatedData.map((row) => (
              <tr key={row.id} className="hover:bg-blue-50/40 transition-colors">
                <td className="px-6 py-4 text-slate-600 font-medium whitespace-nowrap">{row.date}</td>
                {currentDept && currentDept.length > 0 && !currentDept.includes('全部') && (
                  <td className="px-6 py-4 text-slate-600 whitespace-nowrap">{row.dept}</td>
                )}
                {currentDoctorId && currentDoctorId.length > 0 && !currentDoctorId.includes('全部') && (
                  <td className="px-6 py-4 text-slate-600 font-mono text-xs">{row.doctorId}</td>
                )}
                <td className="px-6 py-4 font-medium text-slate-900">{row.name}</td>
                <td className="px-6 py-4">
                  <span className="text-slate-600 text-xs font-mono">
                    {row.code}
                  </span>
                </td>
                <td className="px-6 py-4 text-right tabular-nums text-slate-700 font-medium">{row.usageCount.toLocaleString()}</td>
                <td className="px-6 py-4 text-right tabular-nums text-slate-700 font-medium">
                  {row.percentage.toFixed(1)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Container */}
      <div className="p-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 bg-white">
        <div>
          显示第 <span className="font-medium text-slate-900">{(currentPage - 1) * itemsPerPage + 1}</span> 至 <span className="font-medium text-slate-900">{Math.min(currentPage * itemsPerPage, data.length)}</span> 项，共 <span className="font-medium text-slate-900">{data.length}</span> 项
        </div>
        <div className="flex items-center gap-1.5 border border-slate-200 rounded-lg p-1 bg-slate-50 shadow-sm">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-1.5 rounded-md hover:bg-white hover:shadow-sm disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:shadow-none transition-all"
          >
            <ChevronLeft className="w-4 h-4 text-slate-600" />
          </button>
          
          <div className="flex items-center px-1">
            {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
              let pageNum = i + 1;
              if (totalPages > 5 && currentPage > 3) {
                pageNum = currentPage - 2 + i;
                if (pageNum > totalPages) pageNum = totalPages - (4 - i);
              }
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`min-w-[32px] h-8 flex items-center justify-center rounded-md transition-all text-sm ${
                    currentPage === pageNum 
                      ? 'bg-blue-600 text-white font-medium shadow-md shadow-blue-500/20' 
                      : 'hover:bg-white hover:text-slate-900 hover:shadow-sm text-slate-600'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-1.5 rounded-md hover:bg-white hover:shadow-sm disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:shadow-none transition-all"
          >
            <ChevronRight className="w-4 h-4 text-slate-600" />
          </button>
        </div>
      </div>
    </div>
  );
}

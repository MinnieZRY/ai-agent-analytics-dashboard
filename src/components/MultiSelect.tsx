import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ChevronDown, Check, Search, X } from 'lucide-react';

export interface SelectOption {
  label: string;
  value: string;
  group?: string;
}

interface Props {
  label: string;
  options: (string | SelectOption)[];
  selected: string[];
  onChange: (selected: string[]) => void;
  placeholder?: string;
  clearable?: boolean;
}

export default function MultiSelect({ label, options: rawOptions, selected, onChange, placeholder = '请选择...', clearable = false }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const options: SelectOption[] = useMemo(() => {
    return rawOptions.map(opt => {
      if (typeof opt === 'string') {
        const groupMatch = opt.includes('智能体') ? '智能体' : (opt.includes('工作流') ? '工作流' : undefined);
        return { label: opt, value: opt, group: groupMatch };
      }
      return opt;
    });
  }, [rawOptions]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggle = (option: string) => {
    if (option === '全部') {
      onChange(clearable ? [] : ['全部']);
      return;
    }

    let newSelected = selected.filter(s => s !== '全部');
    if (newSelected.includes(option)) {
      newSelected = newSelected.filter(s => s !== option);
    } else {
      newSelected.push(option);
    }

    if (!clearable && newSelected.length === 0) {
      newSelected = ['全部'];
    }
    onChange(newSelected);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange([]);
  };

  const displayText = selected.length === 0 
    ? placeholder 
    : (selected.includes('全部') 
        ? '全部' 
        : (selected.length > 1 
            ? `已选${selected.length}项` 
            : (options.find(opt => opt.value === selected[0])?.label || selected[0])));

  const filteredOptions = useMemo(() => {
    return options.filter(opt => opt.label.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [options, searchTerm]);

  return (
    <div className="flex flex-col flex-1 min-w-[200px]" ref={containerRef}>
      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{label}</label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full h-[38px] px-3 flex items-center justify-between border border-slate-200 rounded-lg text-sm text-slate-700 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
        >
          <span className="truncate pr-2">{displayText}</span>
          <div className="flex items-center">
            {clearable && selected.length > 0 && (
              <div 
                className="p-0.5 hover:bg-slate-200 rounded-md transition-colors mr-1 cursor-pointer"
                onClick={handleClear}
              >
                <X className="w-3.5 h-3.5 text-slate-400 hover:text-slate-600" />
              </div>
            )}
            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
          </div>
        </button>
        {isOpen && (
          <div className="absolute z-50 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg max-h-60 flex flex-col py-1">
            <div className="px-2 pb-1 sticky top-0 bg-white">
              <div className="flex items-center px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-md">
                <Search className="w-3.5 h-3.5 text-slate-400 mr-1.5 shrink-0" />
                <input
                  type="text"
                  autoFocus
                  placeholder="搜索..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-transparent text-sm focus:outline-none text-slate-700"
                />
              </div>
            </div>
            <div className="overflow-auto flex-1">
              {filteredOptions.length === 0 ? (
                <div className="px-3 py-4 text-center text-sm text-slate-500">无匹配结果</div>
              ) : (
                filteredOptions.map((option, index) => {
                  const isSelected = selected.includes(option.value);
                  const showGroupHeader = option.group && (index === 0 || filteredOptions[index - 1].group !== option.group);
                  return (
                    <React.Fragment key={option.value}>
                      {showGroupHeader && (
                        <div className="px-3 py-1.5 bg-slate-100 text-xs font-semibold text-slate-500 sticky top-0 border-y border-slate-200 shadow-sm z-10">
                          {option.group}
                        </div>
                      )}
                      <div 
                        onClick={() => handleToggle(option.value)}
                        className="flex items-center px-3 py-2 hover:bg-slate-50 cursor-pointer"
                      >
                        <div className={`w-4 h-4 rounded border flex items-center justify-center mr-2 shrink-0 ${isSelected ? 'bg-blue-600 border-blue-600' : 'border-slate-300'}`}>
                          {isSelected && <Check className="w-3 h-3 text-white stroke-[3px]" />}
                        </div>
                        <span className="text-sm text-slate-700 truncate">{option.label}</span>
                      </div>
                    </React.Fragment>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

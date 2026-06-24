export interface AgentRecord {
  id: string;
  date: string;
  dept: string;
  doctorId: string;
  name: string;
  code: string;
  usageCount: number;
  dailyAverage: number;
  percentage: number;
}

export interface ChartDataPoint {
  date: string;
  invocationCount: number;
  invocationRate: number;
  usageRate: number;
}

export const depts = ['心内科', '呼吸内科', '神经内科', '消化内科', '内分泌科', '骨科', '儿科', '急诊科'];
export const doctors = ['D1001', 'D1002', 'D1003', 'D2045', 'D3091', 'D1089', 'D4012'];
export const agents = ['智能预问诊工作流', '病历结构化智能体', '影像辅助诊断(胸部)', '用药安全审查工作流', '出院小结生成智能体', '智能随访排期'];

const agentCodes = agents.map((name, i) => ({
  name,
  code: name.includes('工作流') ? `PROCES-00${i + 1}` : `AGENT-00${i + 1}`
}));

export const mockTableData: AgentRecord[] = Array.from({ length: 45 }).map((_, i) => {
  const isZero = Math.random() > 0.8; // 20% chance of being 0
  return {
    id: `row-${i}`,
    date: `06-${String(Math.floor(Math.random() * 30) + 1).padStart(2, '0')}`,
    dept: depts[i % depts.length],
    doctorId: doctors[i % doctors.length],
    name: agents[i % agents.length] + (i >= 6 ? ` v${Math.floor(i/6) + 1}` : ''),
    code: agentCodes[i % agents.length].code,
    usageCount: isZero ? 0 : Math.floor(Math.random() * 5000) + 100,
    dailyAverage: isZero ? 0 : Math.floor(Math.random() * 150) + 10,
    percentage: isZero ? 0 : Number((Math.random() * 15 + 1).toFixed(2)),
  };
}).sort((a, b) => b.usageCount - a.usageCount);

export const agentOptions = agentCodes.map(d => ({
  label: `${d.name} | ${d.code}`,
  value: d.name,
  group: d.name.includes('工作流') ? '工作流' : '智能体'
})).sort((a, b) => {
  if (a.group === '智能体' && b.group === '工作流') return -1;
  if (a.group === '工作流' && b.group === '智能体') return 1;
  return a.label.localeCompare(b.label);
});

export const generateChartData = (startDateStr: string, endDateStr: string, defaultSegments: number = 8, seed: number = 42): ChartDataPoint[] => {
  const parseLocal = (dateStr: string) => {
    const [y, m, d] = dateStr.split('-');
    return new Date(parseInt(y), parseInt(m) - 1, parseInt(d));
  };

  const startD = parseLocal(startDateStr);
  const endD = parseLocal(endDateStr);
  let start = startD.getTime();
  let end = endD.getTime();
  
  if (start > end) {
    const temp = start;
    start = end;
    end = temp;
  }

  const daysDiff = Math.ceil((end - start) / 86400000) + 1;
  const isSameYear = startD.getFullYear() === endD.getFullYear();
  
  const segments = 8;
  const step = (daysDiff * 86400000) / segments;

  // simple deterministic pseudo-random
  let currentSeed = seed + start + end;
  const random = () => {
    const x = Math.sin(currentSeed++) * 10000;
    return x - Math.floor(x);
  };

  return Array.from({ length: segments }).map((_, i) => {
    const d = new Date(start + i * step);
    
    const hours = d.getHours() + '时';
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();

    let dateStr = '';
    if (daysDiff === 1) {
      dateStr = hours;
    } else if (isSameYear) {
      dateStr = `${month}-${day} ${hours}`;
    } else {
      dateStr = `${year}-${month}-${day} ${hours}`;
    }

    // Use seed to vary magnitude of counts
    const magnitude = Math.max(1, seed * 100);

    return {
      date: dateStr,
      invocationCount: Math.floor(random() * magnitude) + Math.floor(magnitude / 2),
      invocationRate: Number((random() * 20 + 60).toFixed(1)),
      usageRate: Number((random() * 30 + 40).toFixed(1)),
    };
  });
};

export const mockChartData: ChartDataPoint[] = generateChartData('2026-06-01', '2026-06-22', 8);

export const globalStats = {
  totalInvocations: 143285,
  totalDoctors: 1248,
};

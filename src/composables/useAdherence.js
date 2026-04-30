export function useAdherence() {
  
  function calculateComplianceRate(logs) {
    if (!logs || logs.length === 0) return 0;
    const taken = logs.filter(l => l.status === 'taken').length;
    return Math.round((taken / logs.length) * 100);
  }

  function calculateStreaks(logs) {
    // Sort logs by date descending
    const sorted = [...logs].sort((a, b) => b.scheduledTime.seconds - a.scheduledTime.seconds);
    let current = 0;
    let best = 0;
    let temp = 0;
    
    // Simplified streak logic: consecutive days with 100% adherence or just consecutive taken doses
    logs.forEach(l => {
      if (l.status === 'taken') {
        temp++;
        if (temp > best) best = temp;
      } else {
        temp = 0;
      }
    });

    return { current: temp, best };
  }

  function groupLogsByDate(logs) {
    const groups = {};
    logs.forEach(log => {
      const dateString = log.dateString;
      if (!groups[dateString]) groups[dateString] = [];
      groups[dateString].push(log);
    });
    return groups;
  }

  return { calculateComplianceRate, calculateStreaks, groupLogsByDate };
}

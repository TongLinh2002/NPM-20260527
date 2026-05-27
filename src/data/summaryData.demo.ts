import type { SummaryGroup } from './summaryData'

export const summaryDataDemo: SummaryGroup[] = [
  {
    group: 'NUDD',
    rows: [
      {
        name: 'NUDD summary and update',
        phases: [1, 2, 3, 4, 5, 6, 7, 8],
        odmFunctional: 'Phase 1RD\nPhase2~8OPSPE/SQE',
      },
    ],
  },
  {
    group: 'Supply chain',
    rows: [
      { name: 'Supply chain map', phases: [2, 7], odmFunctional: 'MPM/Sales' },
      { name: 'Single/sole source summary', phases: [3, 4, 5, 6, 7, 8], odmFunctional: 'MPM/Sales' },
    ],
  },
  {
    group: 'Process capability',
    rows: [
      {
        name: 'PFMEA & QC flow chart',
        phases: [1, 2, 3, 4, 5, 6, 7, 8],
        odmFunctional: 'OPS PE ME/EE',
      },
    ],
  },
  {
    group: 'Build planning',
    rows: [
      { name: 'L3/L6 packaging validation plan', phases: [3, 4, 5], odmFunctional: 'MPM' },
      { name: 'RTB checklist', phases: [3, 4, 5, 6, 7], odmFunctional: 'MPM' },
      { name: 'Test plan', phases: [2, 3, 4, 5, 6, 7], odmFunctional: 'PE EE/TE' },
      { name: 'FAI audit report', phases: [4, 5, 6], odmFunctional: 'OBE' },
    ],
  },
  // {
  //   group: 'Quality plan',
  //   rows: [
  //     { name: 'Quality control plan', phases: [2, 3, 4, 5, 6, 7, 8], odmFunctional: 'OPS PE' },
  //     { name: 'Inspection standard', phases: [3, 4, 5, 6], odmFunctional: 'OPS QE' },
  //   ],
  // },
  // {
  //   group: 'DEMAA & ITM',
  //   rows: [
  //     { name: 'DEMAA checklist', phases: [4, 5, 6, 7], odmFunctional: 'MPM/OBE' },
  //     { name: 'ITM report', phases: [5, 6, 7, 8], odmFunctional: 'MPM' },
  //   ],
  // },
]

export interface DecoyHabit {
  id: string;
  title: string;
  category: string;
  estimate: string;
}

export const SEED_DECOY_HABITS: DecoyHabit[] = [
  { id: 'dh-1', title: 'Clear primary work inbox to < 10 unread', category: 'Admin', estimate: '10 min' },
  { id: 'dh-2', title: 'Hydration check: 2L water goal', category: 'Health', estimate: 'Daily' },
  { id: 'dh-3', title: 'Review monthly utility & grocery log', category: 'Finance', estimate: '15 min' },
  { id: 'dh-4', title: 'Check kids’ school portal announcements', category: 'Household', estimate: '5 min' },
  { id: 'dh-5', title: '15-minute posture & shoulder stretch', category: 'Focus', estimate: '15 min' },
  { id: 'dh-6', title: 'Prep coffee setup & tomorrow’s priority list', category: 'Routine', estimate: '5 min' },
];

import { ScenarioDrill, ScenarioPackId, SosTriggerTag } from '../../types/domain';
import { AUTISTIC_MISUNDERSTANDINGS_SCENARIOS } from './autisticMisunderstandings';
import { BIPOLAR_ESCALATIONS_SCENARIOS } from './bipolarEscalations';
import { CABIN_FEVER_AND_OUTINGS_SCENARIOS } from './cabinFeverAndOutings';
import { COMPARISONS_TO_OTHERS_SCENARIOS } from './comparisonsToOthers';
import { FINANCIAL_AND_WORK_SCENARIOS } from './financialAndWork';
import { PARENTING_AND_OVERWHELM_SCENARIOS } from './parentingAndOverwhelm';

export const ALL_SCENARIOS: ScenarioDrill[] = [
  ...FINANCIAL_AND_WORK_SCENARIOS,
  ...COMPARISONS_TO_OTHERS_SCENARIOS,
  ...CABIN_FEVER_AND_OUTINGS_SCENARIOS,
  ...AUTISTIC_MISUNDERSTANDINGS_SCENARIOS,
  ...BIPOLAR_ESCALATIONS_SCENARIOS,
  ...PARENTING_AND_OVERWHELM_SCENARIOS,
];

export const SCENARIO_PACK_META: {
  id: ScenarioPackId;
  label: string;
  shortLabel: string;
  description: string;
  count: number;
}[] = [
  {
    id: 'financial_work',
    label: 'Money & Extra Jobs (8)',
    shortLabel: 'Money & Work',
    description: 'Uber/99 demands, $0 margins, Green-Zone family boundary & burnout protection',
    count: FINANCIAL_AND_WORK_SCENARIOS.length,
  },
  {
    id: 'comparisons',
    label: 'Comparisons to Others (7)',
    shortLabel: 'Comparisons',
    description: 'Social media mirages, Brazilian warmth comparisons & envy signals',
    count: COMPARISONS_TO_OTHERS_SCENARIOS.length,
  },
  {
    id: 'cabin_fever',
    label: 'Cabin Fever & Outings (7)',
    shortLabel: 'Cabin Fever',
    description: '"Never go out," doorway ADHD overwhelm, Brazil homesickness & re-entry',
    count: CABIN_FEVER_AND_OUTINGS_SCENARIOS.length,
  },
  {
    id: 'autistic_comms',
    label: 'Autistic Comms & RSD (7)',
    shortLabel: 'Autistic Comms',
    description: 'Literal traps, flat affect, touch-free double bind & sensory pauses',
    count: AUTISTIC_MISUNDERSTANDINGS_SCENARIOS.length,
  },
  {
    id: 'bipolar_escalations',
    label: 'Bipolar Intensity & Sleep (7)',
    shortLabel: 'Bipolar & Sleep',
    description: 'History erasure, 11:30 PM debate defense, prodromal sleep & safety exits',
    count: BIPOLAR_ESCALATIONS_SCENARIOS.length,
  },
  {
    id: 'parenting_overwhelm',
    label: '3-Kid Chaos & ADHD (5)',
    shortLabel: '3-Kid Chaos',
    description: 'Monotropic vs. ADHD clash, 9–13yo screen battles & Late Luteal spills',
    count: PARENTING_AND_OVERWHELM_SCENARIOS.length,
  },
];

export const SOS_TRIGGER_CHIPS: {
  tag: SosTriggerTag;
  label: string;
  hint: string;
}[] = [
  {
    tag: 'money_job',
    label: 'Money / "Get Another Job"',
    hint: 'Uber/99, $0 margin, family boundary',
  },
  {
    tag: 'compared',
    label: 'Compared to Others',
    hint: 'Friends’ husbands, cousins, Brazilian men',
  },
  {
    tag: 'never_go_out',
    label: '"Never Go Out"',
    hint: 'Cabin fever, 4 walls, Brazil homesick',
  },
  {
    tag: 'cold_robotic',
    label: '"You\'re Cold/Robotic"',
    hint: 'Flat affect, literal pause, touch double bind',
  },
  {
    tag: 'late_night',
    label: 'Late-Night Fight',
    hint: '11:30 PM debate, low sleep, history erasure',
  },
  {
    tag: 'kids_chaos',
    label: 'Kids / House Chaos',
    hint: '9–13yo screens, ADHD overload, minor mess',
  },
];

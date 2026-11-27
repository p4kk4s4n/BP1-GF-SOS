import { CareQuest } from '../../types/domain';
import { AUTISTIC_RECHARGE_QUESTS, AUTISTIC_RECHARGE_RITUALS } from './autisticRecharge';
import { COUPLE_MICRO_DATE_QUESTS } from './coupleMicroDates';
import { KIDS_OUTING_QUESTS } from './kidsOutings';
import { TOUCH_FREE_CARE_QUESTS } from './touchFreeCare';

export const ALL_QUESTS: CareQuest[] = [
  ...KIDS_OUTING_QUESTS,
  ...COUPLE_MICRO_DATE_QUESTS,
  ...TOUCH_FREE_CARE_QUESTS,
  ...AUTISTIC_RECHARGE_QUESTS,
];

export {
  KIDS_OUTING_QUESTS,
  COUPLE_MICRO_DATE_QUESTS,
  TOUCH_FREE_CARE_QUESTS,
  AUTISTIC_RECHARGE_QUESTS,
  AUTISTIC_RECHARGE_RITUALS,
};

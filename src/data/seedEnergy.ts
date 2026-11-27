import { EnergyRitual } from '../types/domain';
import { AUTISTIC_RECHARGE_RITUALS } from './quests/autisticRecharge';

export interface MaskingVsBridgingCard {
  id: string;
  situation: string;
  harmfulMasking: string;
  healthyBridging: string;
}

export const MASKING_VS_BRIDGING_CARDS: MaskingVsBridgingCard[] = [
  {
    id: 'mb-1',
    situation: 'During an intense emotional outburst or comparison',
    harmfulMasking:
      'Smiling while dissociating, swallowing literal insults as truth, or fawning with expensive promises you cannot afford.',
    healthyBridging:
      'Using one concise LEAP validation line to keep the room safe, then taking a predictable 20-minute sensory pause if volume stays high.',
  },
  {
    id: 'mb-2',
    situation: 'Acoustic overload with 3 pre-teens (9–13) + loud TV/kitchen',
    harmfulMasking:
      'Forcing yourself to sit unprotected without earplugs until your brain goes completely non-verbal or snaps.',
    healthyBridging:
      'Wearing discreet acoustic filters/earplugs openly and stating calmly: "My ears are overloaded, I’m putting these in so I can stay present."',
  },
  {
    id: 'mb-3',
    situation: 'Listening with autistic flat affect',
    harmfulMasking:
      'Exhausting yourself trying to perform exaggerated theatrical facial expressions for 30 straight minutes.',
    healthyBridging:
      'Keeping your natural relaxed face while adding a brief verbal marker: "I’m quiet because I’m taking this in carefully."',
  },
  {
    id: 'mb-4',
    situation: 'Pre-agreed calm ("Green Zone") conversations',
    harmfulMasking:
      'Pretending you have infinite social stamina and never explaining your sensory limits or recovery needs.',
    healthyBridging:
      'Sharing clear, non-blaming Green-Zone scripts so your wife knows quiet recovery protects the marriage rather than rejecting her.',
  },
];

export const SEED_ENERGY_RITUALS: EnergyRitual[] = AUTISTIC_RECHARGE_RITUALS;

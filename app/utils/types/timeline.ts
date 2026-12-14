import type {
  ExperienceBullet,
  ExperienceHighlight,
  LinkedName,
} from './experiences';

/** One entry of the career timeline: a job or a diploma. */
export interface TimelineEntry {
  bullets: ExperienceBullet[];
  current: boolean;
  description?: null | string;
  highlights?: ExperienceHighlight[];
  id: string;
  kind: 'education' | 'work';
  location?: null | string;
  organisation: LinkedName;
  period: string;
  start: string;
  technos: string[];
  title: string;
}

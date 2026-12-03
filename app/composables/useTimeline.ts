import type { TimelineEntry } from '~/utils';

// Diplomas only have a year: "2024" sorts as "2024-00", before any month of that year.
const sortKey = (start: string) => (start.length === 4 ? `${start}-00` : start);

export const useTimeline = () => {
  const { experiences } = useExperiences();
  const { educations } = useEducations();

  const entries = computed<TimelineEntry[]>(() =>
    [
      ...experiences.value.map((experience): TimelineEntry => ({
        bullets: experience.bullets,
        current: experience.current,
        highlights: experience.highlights,
        id: `work-${experience.id}`,
        kind: 'work',
        location: experience.location,
        organisation: experience.company,
        period: experience.period,
        start: experience.start,
        technos: experience.technos,
        title: experience.post,
      })),
      ...educations.value.map((education): TimelineEntry => ({
        bullets: [],
        current: education.current,
        description: education.description,
        id: `education-${education.id}`,
        kind: 'education',
        organisation: { name: education.location ?? '' },
        period: education.period ?? '',
        start: education.start,
        technos: [],
        title: education.title,
      })),
    ].sort((a, b) => sortKey(b.start).localeCompare(sortKey(a.start)))
  );

  return { entries };
};

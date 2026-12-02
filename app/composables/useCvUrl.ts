import cvFiles from '~/assets/data/cvFiles.json';
import type { CvFiles } from '~/utils/types/cvFiles';

const cvFilesByLocale: CvFiles = cvFiles;

export const useCvUrl = () => {
  const { locale } = useI18n({ useScope: 'global' });

  return computed(() => {
    const fileName = cvFilesByLocale[locale.value];
    return fileName ? `/documents/${fileName}` : null;
  });
};

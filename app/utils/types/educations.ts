export interface Education {
  current: boolean;
  description?: null | string;
  id: string;
  location?: null | string;
  period?: null | string;
  start: string;
  title: string;
}

/** Shape of the JSON data; the texts live in the locale files under the id. A null end means ongoing. */
export interface EducationData {
  end: null | string;
  id: string;
  start: string;
}

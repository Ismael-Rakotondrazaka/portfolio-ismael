export interface Contact {
  external: boolean;
  href: string;
  icon: string;
  id: ContactId;
  text: string;
}

export type ContactId = 'email' | 'github' | 'linkedin' | 'phone' | 'website';

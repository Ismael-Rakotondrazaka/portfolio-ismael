import contactsData from '~/assets/data/contacts.json';

import type { Contact, ContactId } from './types/contacts';

const contacts = contactsData as Contact[];

export const pickContacts = (ids: ContactId[]): Contact[] =>
  ids
    .map(id => contacts.find(contact => contact.id === id))
    .filter((contact): contact is Contact => !!contact);

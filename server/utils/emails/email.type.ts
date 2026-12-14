export const EmailTemplate = {
  CONTACT: 'CONTACT',
} as const;

export type EmailTemplate = keyof typeof EmailTemplate;

export const EmailTemplateBrevoId: Record<EmailTemplate, number> = {
  CONTACT: 2,
};

export interface EmailSendResult {
  error?: string;
  messageId?: string;
  sentAt: Date;
  success: boolean;
}

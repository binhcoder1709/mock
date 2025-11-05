import { MailTemplates } from 'src/common/constrants';

export interface IMailQueue {
  from?: string;
  to: string;
  subject: string;
  template: MailTemplates;
  data: Record<string, any>;
}

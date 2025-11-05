import { Injectable } from '@nestjs/common';
import * as ejs from 'ejs';
import * as fs from 'fs';
import * as nodemailer from 'nodemailer';
import * as path from 'path';
import { MailTemplates } from 'src/common/constrants';

@Injectable()
export class MailerService {
  private transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  async sendMail(
    from: string,
    to: string,
    subject: string,
    template: MailTemplates,
    data: Record<string, any>,
  ): Promise<void> {
    const templatePath = path.join(
      __dirname,
      '..',
      '..',
      'templates',
      `${template}.ejs`,
    );
    const templateString = fs.readFileSync(templatePath, 'utf-8');
    const html = ejs.render(templateString, data);

    await this.transporter.sendMail({
      from: from || 'no-reply@example.com',
      to,
      subject,
      html,
    });
  }
}

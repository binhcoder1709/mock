import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import { Job } from 'bullmq';
import { QueueName } from 'src/common/constrants';
import { IMailQueue } from 'src/common/interfaces/mail.interface';
import { MailerService } from 'src/shared/providers/mailer/mailer.service';

@Injectable()
@Processor(QueueName.MAIL)
export class MailConsumerService extends WorkerHost {
  constructor(private readonly mailerService: MailerService) {
    super();
  }

  async process(job: Job<IMailQueue>): Promise<void> {
    const { data } = job;
    await this.mailerService.sendMail(
      data?.from || 'no-reply@example.com',
      data.to,
      data.subject,
      data.template,
      data,
    );
  }
}

import { DbName } from 'src/common/constrants';
import { Entity } from 'typeorm';
import { BaseEntity } from './base.entity';

@Entity({ name: DbName.ANSWER })
export class Answer extends BaseEntity {}

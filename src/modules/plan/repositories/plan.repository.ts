import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Plan } from 'src/shared/database/mysql/entities/plan.entity';
import { In, Repository } from 'typeorm';

@Injectable()
export class PlanRepository {
  constructor(
    @InjectRepository(Plan) private readonly PlanRepo: Repository<Plan>,
  ) {}

  async findAll(): Promise<Plan[]> {
    return await this.PlanRepo.find();
  }

  async findById(id: string): Promise<Plan | null> {
    return await this.PlanRepo.findOneBy({ id });
  }

  async findByIds(ids: string[]): Promise<Plan[]> {
    return await this.PlanRepo.find({ where: { id: In(ids) } });
  }

  async createOne(doc: Partial<Plan>): Promise<Plan> {
    return await this.PlanRepo.save(doc);
  }

  async updateAndReturn(id: string, doc: Partial<Plan>): Promise<Plan | null> {
    await this.PlanRepo.update(id, doc);

    return await this.PlanRepo.findOneBy({ id });
  }

  async deleteOne(id: string): Promise<void> {
    await this.PlanRepo.delete(id);
  }
}

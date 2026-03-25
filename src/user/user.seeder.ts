/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { faker } from '@faker-js/faker';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UserSeeder {
  constructor(
    @InjectRepository(User) private readonly userRepo: Repository<User>,
  ) {}

  async seed(count: number = 1000, batchSize: number = 500) {
    if (count <= batchSize) {
      await this.seeding(count);
    } else {
      let created = 0;
      while (created < count) {
        const currentBatchSize = Math.min(batchSize, count - created);
        await this.seeding(currentBatchSize);
        created += currentBatchSize;
      }
      console.log(`✅ Finished seeding ${count} users`);
    }
  }

  private async seeding(count: number) {
    const users: User[] = [];
    for (let i = 0; i < count; i++) {
      const user = this.userRepo.create({
        id: faker.string.uuid(),
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        middleName: faker.person.middleName(),
        fullName: faker.person.fullName(),
        gender: faker.person.gender(),
        jobArea: faker.person.jobArea(),
        jobDescriptor: faker.person.jobDescriptor(),
        jobTitle: faker.person.jobTitle(),
        jobType: faker.person.jobType(),
        zodiacSign: faker.person.zodiacSign(),
        isActive: faker.datatype.boolean(),
      });
      users.push(user);
    }
    await this.userRepo.save(users);
    console.log(`Seeded ${count} users`);
  }
}

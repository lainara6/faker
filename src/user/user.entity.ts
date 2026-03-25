// src/users/user.entity.ts
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  middleName: string;

  @Column()
  fullName: string;

  @Column()
  gender: string;

  @Column()
  jobArea: string;

  @Column()
  jobDescriptor: string;

  @Column()
  jobTitle: string;

  @Column()
  jobType: string;

  @Column()
  zodiacSign: string;

  @Column({ default: true })
  isActive: boolean;
}

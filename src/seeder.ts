/* eslint-disable @typescript-eslint/no-floating-promises */
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UserSeeder } from './user/user.seeder';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  try {
    const seeder = app.get(UserSeeder);
    const countArg = process.argv[2];
    const batchSizeArg = process.argv[3];
    const count = countArg ? parseInt(countArg) : 1000;
    const batchSize = batchSizeArg ? parseInt(batchSizeArg) : 500;
    await seeder.seed(count, batchSize);
    console.log('✅ Seeding complete!');
  } catch (err) {
    console.error('❌ Seeding failed:', err);
  } finally {
    await app.close();
  }
}

bootstrap();

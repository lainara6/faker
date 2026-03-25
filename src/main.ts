/* eslint-disable @typescript-eslint/no-floating-promises */
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UserSeeder } from './user/user.seeder';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const seeder = app.get(UserSeeder);
  await seeder.seed(10);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

import { DataSource } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { User } from './src/users/entities/user.entity';
import { Note } from './src/notes/entities/note.entity';

const configService = new ConfigService();

export default new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL || configService.get('DATABASE_URL'),
  entities: [User, Note],
  migrations: ['src/migrations/*.ts'],
  ssl: {
    rejectUnauthorized: false,
  },
});

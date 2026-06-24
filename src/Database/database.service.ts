import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class DatabaseService extends PrismaClient implements OnModuleInit {
  constructor(private config: ConfigService) {
    const databaseUrl = config.get<string>('DATABASE_URL');
    if (!databaseUrl) {
      throw new Error('DATABASE_URL is not defined. Ensure the correct env file is loaded.');
    }

    const pool = new PrismaPg({
      connectionString: databaseUrl,
    });
    super({
      adapter: pool,
    });
  }
  async onModuleInit() {
    await this.$connect();
  }
}

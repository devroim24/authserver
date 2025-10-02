import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AgentsModule } from './agents/agents.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      cache: true,
      isGlobal: true,
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule], // ConfigService를 사용하기 위해 import
      useFactory: async (configService: ConfigService) => ({
        //uri: configService.get<string>('MONGODB_ATLAS_JPN_URL'), // .env의 환경 변수 사용
        uri: configService.get<string>('MONGODB_ATLAS_JPNOLD_URL'), // .env의 환경 변수 사용
      }),
      inject: [ConfigService],
    }),
    AgentsModule,
  ],
})
export class AppModule { }
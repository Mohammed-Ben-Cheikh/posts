import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PostsToModule } from './poststo/posts.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      host: '127.0.0.1',
      port: 5432,
      password: 'StrongPassword123!',
      database: 'goats',
      username: 'postgres',
      type: 'postgres',
      autoLoadEntities: true,
      synchronize: true,
    }),
    PostsToModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

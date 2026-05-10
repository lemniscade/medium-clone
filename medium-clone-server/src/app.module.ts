import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthService } from './modules/auth/auth.service';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { ArticlesModule } from './modules/articles/articles.module';
import { AppConfigModule } from './config/config.module';
import { DatabaseModule } from './database/database.module';
import { JwtService } from '@nestjs/jwt';
import { CommentsModule } from './modules/comments/comments.module';

@Module({
  imports: [AuthModule, UsersModule, ArticlesModule,AppConfigModule,DatabaseModule, CommentsModule],
  controllers: [AppController],
  providers: [AppService, AuthService,JwtService],
})
export class AppModule {}

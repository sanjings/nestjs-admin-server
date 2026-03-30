import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './modules/user/user.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '123456',
      database: 'nestjs_admin',
      autoLoadEntities: true,
      synchronize: true,
      charset: 'utf8mb4'
    }),
    UserModule,
    AuthModule
  ]
  // controllers: [AppController],
  // providers: [AppService]
})
export class AppModule {}

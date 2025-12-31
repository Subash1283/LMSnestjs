import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { JwtStrategy } from './jwt.strategy';
import { StringValue } from 'ms';
import { authController } from './auth.controller';

@Module({
  imports: [
    ConfigModule,
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.getOrThrow<StringValue>('JWT_SECRET'),
        signOptions: {
          expiresIn: '1d'
        },
      }),
    }),
  ],
   controllers:[authController],
  providers: [AuthService, JwtStrategy],
  exports:[AuthService]

})
export class AuthModule {}

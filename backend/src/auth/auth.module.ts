import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { OtpService } from './otp.service';
import { JwtStrategy } from './jwt.strategy';
import { RolesGuard } from './roles.guard';
import { User, UserSchema } from '../schemas/user.schema';
import { Farmer, FarmerSchema } from '../schemas/farmer.schema';
import { Individual, IndividualSchema } from '../schemas/individual.schema';
import { Technician, TechnicianSchema } from '../schemas/technician.schema';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'your-secret-key',
      signOptions: { expiresIn: '7d' },
    }),
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: Farmer.name, schema: FarmerSchema },
      { name: Individual.name, schema: IndividualSchema },
      { name: Technician.name, schema: TechnicianSchema },
    ]),
  ],
  controllers: [AuthController],
  providers: [AuthService, OtpService, JwtStrategy, RolesGuard],
  exports: [AuthService],
})
export class AuthModule {}

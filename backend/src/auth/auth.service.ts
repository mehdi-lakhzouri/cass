import {
  Injectable,
  ConflictException,
  UnauthorizedException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import { User, UserRole } from '../schemas/user.schema';
import { Farmer } from '../schemas/farmer.schema';
import { Individual } from '../schemas/individual.schema';
import { Technician } from '../schemas/technician.schema';
import { OtpService } from './otp.service';
import {
  FarmerSignupDto,
  FarmerLoginDto,
  VerifyOtpDto,
  UpdateFarmerProfileDto,
} from '../dto/farmer.dto';
import { IndividualTechnicianSignupDto } from '../dto/individual-technician.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    @InjectModel(Farmer.name) private farmerModel: Model<Farmer>,
    @InjectModel(Individual.name) private individualModel: Model<Individual>,
    @InjectModel(Technician.name) private technicianModel: Model<Technician>,
    private otpService: OtpService,
    private jwtService: JwtService,
  ) {}

  async farmerSignup(dto: FarmerSignupDto) {
    const existingUser = await this.userModel.findOne({
      phone_number: dto.phone_number,
    });

    if (existingUser) {
      throw new ConflictException('Phone number already registered');
    }

    const otp = await this.otpService.sendOtp(dto.phone_number);

    const user = await this.userModel.create({
      full_name: dto.full_name,
      phone_number: dto.phone_number,
      role: UserRole.FARMER,
      isVerified: false,
    });

    await this.farmerModel.create({ userId: user._id });

    return { message: 'OTP sent to phone number', otp }; // Remove otp in production
  }

  async farmerLogin(dto: FarmerLoginDto) {
    const user = await this.userModel.findOne({
      phone_number: dto.phone_number,
      role: UserRole.FARMER,
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const otp = await this.otpService.sendOtp(dto.phone_number);

    return { message: 'OTP sent to phone number', otp }; // Remove otp in production
  }

  async verifyOtp(dto: VerifyOtpDto) {
    const isValid = await this.otpService.verifyOtp(
      dto.phone_number,
      dto.otp,
    );

    if (!isValid) {
      throw new UnauthorizedException('Invalid or expired OTP');
    }

    const user = await this.userModel.findOne({
      phone_number: dto.phone_number,
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    user.isVerified = true;
    await user.save();

    const payload = {
      sub: user._id,
      phone_number: user.phone_number,
      role: user.role,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user._id,
        full_name: user.full_name,
        phone_number: user.phone_number,
        role: user.role,
      },
    };
  }

  async individualTechnicianSignup(dto: IndividualTechnicianSignupDto) {
    const existingUser = await this.userModel.findOne({
      $or: [{ phone_number: dto.phone_number }, { email: dto.email }],
    });

    if (existingUser) {
      throw new ConflictException('Email or phone number already registered');
    }

    const user = await this.userModel.create({
      full_name: dto.full_name,
      email: dto.email,
      phone_number: dto.phone_number,
      role: dto.role,
      isVerified: true, // Classic signup is auto-verified
    });

    if (dto.role === UserRole.INDIVIDUAL) {
      await this.individualModel.create({
        userId: user._id,
        system_capacity_kwp: dto.system_capacity_kwp,
        has_battery: dto.has_battery,
        address: dto.address,
      });
    } else if (dto.role === UserRole.TECHNICIAN) {
      await this.technicianModel.create({
        userId: user._id,
        maintenance_type: dto.maintenance_type,
      });
    }

    const payload = {
      sub: user._id,
      phone_number: user.phone_number,
      role: user.role,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user._id,
        full_name: user.full_name,
        email: user.email,
        phone_number: user.phone_number,
        role: user.role,
      },
    };
  }

  async updateFarmerProfile(userId: string, dto: UpdateFarmerProfileDto) {
    const user = await this.userModel.findById(userId);

    if (!user || user.role !== UserRole.FARMER) {
      throw new NotFoundException('Farmer not found');
    }

    const farmer = await this.farmerModel.findOne({ userId: user._id });

    if (!farmer) {
      throw new NotFoundException('Farmer profile not found');
    }

    Object.assign(farmer, dto);
    await farmer.save();

    return farmer;
  }

  async getFarmerProfile(userId: string) {
    const user = await this.userModel.findById(userId);

    if (!user || user.role !== UserRole.FARMER) {
      throw new NotFoundException('Farmer not found');
    }

    const farmer = await this.farmerModel.findOne({ userId: user._id });

    return {
      user: {
        id: user._id,
        full_name: user.full_name,
        phone_number: user.phone_number,
      },
      profile: farmer,
    };
  }
}

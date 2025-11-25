import {
  Controller,
  Post,
  Body,
  Get,
  Put,
  UseGuards,
  Request,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';
import {
  FarmerSignupDto,
  FarmerLoginDto,
  VerifyOtpDto,
  UpdateFarmerProfileDto,
} from '../dto/farmer.dto';
import { IndividualTechnicianSignupDto } from '../dto/individual-technician.dto';
import { Roles } from './roles.decorator';
import { RolesGuard } from './roles.guard';
import { UserRole } from '../schemas/user.schema';

@Controller('api/v1/auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('farmer/signup')
  async farmerSignup(@Body() dto: FarmerSignupDto) {
    return this.authService.farmerSignup(dto);
  }

  @Post('farmer/login')
  async farmerLogin(@Body() dto: FarmerLoginDto) {
    return this.authService.farmerLogin(dto);
  }

  @Post('verify-otp')
  async verifyOtp(@Body() dto: VerifyOtpDto) {
    return this.authService.verifyOtp(dto);
  }

  @Post('individual-technician/signup')
  async individualTechnicianSignup(@Body() dto: IndividualTechnicianSignupDto) {
    return this.authService.individualTechnicianSignup(dto);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.FARMER)
  @Get('farmer/profile')
  async getFarmerProfile(@Request() req) {
    return this.authService.getFarmerProfile(req.user.userId);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.FARMER)
  @Put('farmer/profile')
  async updateFarmerProfile(
    @Request() req,
    @Body() dto: UpdateFarmerProfileDto,
  ) {
    return this.authService.updateFarmerProfile(req.user.userId, dto);
  }
}

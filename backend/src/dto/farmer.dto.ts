import { IsString, IsNotEmpty, IsPhoneNumber } from 'class-validator';

export class FarmerSignupDto {
  @IsString()
  @IsNotEmpty()
  full_name: string;

  @IsString()
  @IsNotEmpty()
  phone_number: string;
}

export class FarmerLoginDto {
  @IsString()
  @IsNotEmpty()
  full_name: string;

  @IsString()
  @IsNotEmpty()
  phone_number: string;
}

export class VerifyOtpDto {
  @IsString()
  @IsNotEmpty()
  phone_number: string;

  @IsString()
  @IsNotEmpty()
  otp: string;
}

export class UpdateFarmerProfileDto {
  @IsString()
  farm_location?: string;

  @IsString()
  farm_type?: string;

  @IsString()
  irrigation_method?: string;
}

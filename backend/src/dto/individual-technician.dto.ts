import { IsString, IsNotEmpty, IsEmail, IsEnum, IsNumber, IsBoolean, ValidateIf } from 'class-validator';
import { UserRole } from '../schemas/user.schema';
import { MaintenanceType } from '../schemas/technician.schema';

export class IndividualTechnicianSignupDto {
  @IsString()
  @IsNotEmpty()
  full_name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  phone_number: string;

  @IsEnum(UserRole)
  @IsNotEmpty()
  role: UserRole.INDIVIDUAL | UserRole.TECHNICIAN;

  // Individual fields
  @ValidateIf((o) => o.role === UserRole.INDIVIDUAL)
  @IsNumber()
  @IsNotEmpty()
  system_capacity_kwp?: number;

  @ValidateIf((o) => o.role === UserRole.INDIVIDUAL)
  @IsBoolean()
  @IsNotEmpty()
  has_battery?: boolean;

  @ValidateIf((o) => o.role === UserRole.INDIVIDUAL)
  @IsString()
  @IsNotEmpty()
  address?: string;

  // Technician fields
  @ValidateIf((o) => o.role === UserRole.TECHNICIAN)
  @IsEnum(MaintenanceType)
  @IsNotEmpty()
  maintenance_type?: MaintenanceType;
}

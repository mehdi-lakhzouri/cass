import { Injectable } from '@nestjs/common';

@Injectable()
export class OtpService {
  private otpStore = new Map<string, { otp: string; expiry: Date }>();

  generateOtp(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  async sendOtp(phoneNumber: string): Promise<string> {
    const otp = this.generateOtp();
    const expiry = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    this.otpStore.set(phoneNumber, { otp, expiry });

    // In production, integrate with SMS provider (Twilio, etc.)
    console.log(`OTP for ${phoneNumber}: ${otp}`);

    return otp;
  }

  async verifyOtp(phoneNumber: string, otp: string): Promise<boolean> {
    const stored = this.otpStore.get(phoneNumber);

    if (!stored) {
      return false;
    }

    if (new Date() > stored.expiry) {
      this.otpStore.delete(phoneNumber);
      return false;
    }

    if (stored.otp === otp) {
      this.otpStore.delete(phoneNumber);
      return true;
    }

    return false;
  }
}

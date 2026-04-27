import { Controller, Post, Body, UseGuards, Request, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() body: { name: string; email: string; password: string; role: string }) {
    return this.authService.register(body);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body('email') email: string, @Body('password') password: string) {
    return this.authService.login(email, password);
  }

  @Post('donor/send-otp')
  async sendOtp(@Body('phoneNumber') phoneNumber: string) {
    return this.authService.sendOtp(phoneNumber);
  }

  @Post('donor/verify-otp')
  @HttpCode(HttpStatus.OK)
  async verifyOtp(@Body('phoneNumber') phoneNumber: string, @Body('otp') otp: string) {
    return this.authService.verifyOtp(phoneNumber, otp);
  }

  @Post('donor/register')
  async registerDonor(@Body() body: any) {
    return this.authService.registerDonor(body);
  }

  @Post('officer/login')
  @HttpCode(HttpStatus.OK)
  async loginOfficer(@Body('email') email: string, @Body('password') password: string) {
    return this.authService.loginOfficer(email, password);
  }

  @Post('officer/setup-2fa')
  async setup2fa(@Body('officerId') officerId: string) {
    return this.authService.setup2fa(officerId);
  }

  @Post('refresh-token')
  @HttpCode(HttpStatus.OK)
  async refreshToken(@Body('token') token: string) {
    return this.authService.refreshToken(token);
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  async logout() {
    // In a stateless JWT system, logout is handled client side by deleting the token.
    // For enhanced security, we could implement a token blacklist using Redis here.
    return { success: true, message: 'Logged out successfully' };
  }
}

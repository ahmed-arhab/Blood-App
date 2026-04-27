import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  // Donor Authentication
  async sendOtp(phoneNumber: string) {
    // In a real scenario, integrate with Twilio or Firebase Admin
    // For MVP, we simulate sending an OTP.
    return { success: true, message: `OTP sent to ${phoneNumber}` };
  }

  async verifyOtp(phoneNumber: string, otp: string) {
    // Simulated OTP verification
    if (otp !== '123456') { // Fixed OTP for testing
      throw new UnauthorizedException('Invalid OTP');
    }

    let user = await this.prisma.user.findUnique({
      where: { phoneNumber },
    });

    if (!user) {
      // Create user if not exists, though full register is preferred
      user = await this.prisma.user.create({
        data: {
          phoneNumber,
          fullName: 'New Donor',
          dateOfBirth: new Date(),
          bloodType: 'Unknown',
          gender: 'Unknown',
        },
      });
    }

    return this.generateToken(user.id, 'DONOR');
  }

  async register(data: { name: string; email: string; password: string; role: string }) {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    if (data.role === 'donor') {
      const existing = await this.prisma.user.findUnique({ where: { email: data.email } });
      if (existing) throw new BadRequestException('User already exists');

      const user = await this.prisma.user.create({
        data: {
          fullName: data.name,
          email: data.email,
          password: hashedPassword,
          role: 'donor',
          phoneNumber: '', // placeholder
          dateOfBirth: new Date(),
          bloodType: 'Unknown',
          gender: 'Unknown',
        },
      });
      return this.generateToken(user.id, 'DONOR');
    } else if (data.role === 'health_center') {
      const existing = await this.prisma.healthCenterOfficer.findUnique({ where: { email: data.email } });
      if (existing) throw new BadRequestException('Officer already exists');

      // For simplicity, link to first health center or create one
      let healthCenter = await this.prisma.healthCenter.findFirst();
      if (!healthCenter) {
        healthCenter = await this.prisma.healthCenter.create({
          data: {
            name: data.name,
            address: 'Default Address',
            city: 'Default City',
            state: 'Default State',
            country: 'Default Country',
            contactPerson: data.name,
            phoneNumber: '',
            email: data.email,
            licenseNumber: 'DEFAULT',
          },
        });
      }

      const officer = await this.prisma.healthCenterOfficer.create({
        data: {
          healthCenterId: healthCenter.id,
          fullName: data.name,
          email: data.email,
          passwordHash: hashedPassword,
          role: 'admin',
        },
      });
      return this.generateToken(officer.id, 'OFFICER');
    } else {
      throw new BadRequestException('Invalid role');
    }
  }

  async login(email: string, password: string) {
    // Try donor first
    let user = await this.prisma.user.findUnique({ where: { email } });
    if (user && user.password) {
      const isValid = await bcrypt.compare(password, user.password);
      if (isValid) return this.generateToken(user.id, 'DONOR');
    }

    // Try officer
    const officer = await this.prisma.healthCenterOfficer.findUnique({ where: { email } });
    if (officer) {
      const isValid = await bcrypt.compare(password, officer.passwordHash);
      if (isValid) return this.generateToken(officer.id, 'OFFICER');
    }

    throw new UnauthorizedException('Invalid credentials');
  }

  // Officer Authentication
  async loginOfficer(email: string, password: string) {
    const officer = await this.prisma.healthCenterOfficer.findUnique({
      where: { email },
    });

    if (!officer) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, officer.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Update last login
    await this.prisma.healthCenterOfficer.update({
      where: { id: officer.id },
      data: { lastLogin: new Date() },
    });

    return this.generateToken(officer.id, 'OFFICER');
  }

  async setup2fa(officerId: string) {
    // Mock 2FA setup
    return { success: true, secret: 'MOCK_SECRET' };
  }

  async refreshToken(oldToken: string) {
    try {
      const decoded: any = this.jwtService.decode(oldToken);
      if (!decoded || !decoded.sub) throw new UnauthorizedException();
      return this.generateToken(decoded.sub, decoded.role);
    } catch (e) {
      throw new UnauthorizedException('Invalid token');
    }
  }

  private generateToken(userId: string, role: string) {
    const payload = { sub: userId, role };
    return {
      access_token: this.jwtService.sign(payload),
      refresh_token: this.jwtService.sign(payload, { expiresIn: '7d' }),
      role,
    };
  }
}

import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private prisma: PrismaService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'super-secret-key',
    });
  }

  async validate(payload: any) {
    // Payload should have sub (userId or officerId) and role
    if (payload.role === 'DONOR') {
      const user = await this.prisma.user.findUnique({
        where: { id: payload.sub },
      });
      if (!user) throw new UnauthorizedException();
      return { ...user, type: 'DONOR' };
    } else {
      const officer = await this.prisma.healthCenterOfficer.findUnique({
        where: { id: payload.sub },
      });
      if (!officer) throw new UnauthorizedException();
      return { ...officer, type: 'OFFICER' };
    }
  }
}

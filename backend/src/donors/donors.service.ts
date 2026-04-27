import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class DonorsService {
  constructor(private prisma: PrismaService) {}

  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        healthCenter: true,
      },
    });
    if (!user) throw new NotFoundException('Donor not found');
    return user;
  }

  async updateProfile(userId: string, updateData: any) {
    return this.prisma.user.update({
      where: { id: userId },
      data: updateData,
    });
  }

  async getDonationHistory(userId: string) {
    return this.prisma.donationRecord.findMany({
      where: { donorId: userId },
      include: { healthCenter: true },
      orderBy: { donationDate: 'desc' },
    });
  }

  async getNextEligibleDate(userId: string) {
    const lastDonation = await this.prisma.donationRecord.findFirst({
      where: { donorId: userId },
      orderBy: { donationDate: 'desc' },
    });

    if (!lastDonation) {
      return { eligible: true, date: new Date() };
    }

    const nextDate = new Date(lastDonation.donationDate);
    nextDate.setDate(nextDate.getDate() + 56); // 56 days gap

    return {
      eligible: new Date() >= nextDate,
      nextEligibleDate: nextDate,
    };
  }

  async getActiveCampaigns() {
    return this.prisma.campaign.findMany({
      where: { status: 'active' },
      include: { healthCenter: true },
    });
  }
}

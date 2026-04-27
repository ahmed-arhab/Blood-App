import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class HealthCentersService {
  constructor(private prisma: PrismaService) {}

  async getOfficer(officerId: string) {
    const officer = await this.prisma.healthCenterOfficer.findUnique({ where: { id: officerId } });
    if (!officer) throw new NotFoundException('Officer not found');
    return officer;
  }

  async getCenter(centerId: string) {
    const center = await this.prisma.healthCenter.findUnique({ where: { id: centerId } });
    if (!center) throw new NotFoundException('Center not found');
    return center;
  }

  async getDashboardStats(centerId: string) {
    const totalDonors = await this.prisma.user.count({ where: { healthCenterId: centerId } });
    const totalDonations = await this.prisma.donationRecord.count({ where: { healthCenterId: centerId } });
    const center = await this.prisma.healthCenter.findUnique({ where: { id: centerId } });
    
    return {
      totalDonors,
      totalDonations,
      bloodInventory: center?.bloodInventory || {},
    };
  }

  async getDonors(centerId: string) {
    return this.prisma.user.findMany({
      where: { healthCenterId: centerId },
    });
  }

  async getBloodInventory(centerId: string) {
    const center = await this.prisma.healthCenter.findUnique({ where: { id: centerId } });
    if (!center) throw new NotFoundException('Center not found');
    return center.bloodInventory || {};
  }

  async updateBloodInventory(centerId: string, inventory: any) {
    return this.prisma.healthCenter.update({
      where: { id: centerId },
      data: { bloodInventory: inventory },
    });
  }
}

import { Controller, Get, Put, Body, UseGuards, Request } from '@nestjs/common';
import { DonorsService } from './donors.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('donors')
@UseGuards(JwtAuthGuard)
export class DonorsController {
  constructor(private donorsService: DonorsService) {}

  @Get('me')
  async getProfile(@Request() req) {
    return this.donorsService.getProfile(req.user.id);
  }

  @Put('profile')
  async updateProfile(@Request() req, @Body() updateData: any) {
    return this.donorsService.updateProfile(req.user.id, updateData);
  }

  @Get('donation-history')
  async getDonationHistory(@Request() req) {
    return this.donorsService.getDonationHistory(req.user.id);
  }

  @Get('next-eligible-date')
  async getNextEligibleDate(@Request() req) {
    return this.donorsService.getNextEligibleDate(req.user.id);
  }

  @Get('campaigns')
  async getCampaigns() {
    return this.donorsService.getActiveCampaigns();
  }
}

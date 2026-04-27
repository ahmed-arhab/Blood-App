import { Controller, Get, Put, Body, UseGuards, Param, Request, ForbiddenException } from '@nestjs/common';
import { HealthCentersService } from './health-centers.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('health-centers')
@UseGuards(JwtAuthGuard)
export class HealthCentersController {
  constructor(private hcService: HealthCentersService) {}

  private checkAccess(req: any, centerId: string) {
    if (req.user.type !== 'OFFICER' || req.user.healthCenterId !== centerId) {
      throw new ForbiddenException('Access denied');
    }
  }

  @Get('me')
  async getMyCenter(@Request() req) {
    if (req.user.role !== 'OFFICER') throw new ForbiddenException('Access denied');
    const officer = await this.hcService.getOfficer(req.user.id);
    return this.hcService.getCenter(officer.healthCenterId);
  }

  @Get(':id/dashboard')
  async getDashboard(@Request() req, @Param('id') id: string) {
    this.checkAccess(req, id);
    return this.hcService.getDashboardStats(id);
  }

  @Get(':id/donors')
  async getDonors(@Request() req, @Param('id') id: string) {
    this.checkAccess(req, id);
    return this.hcService.getDonors(id);
  }

  @Get(':id/blood-inventory')
  async getInventory(@Request() req, @Param('id') id: string) {
    this.checkAccess(req, id);
    return this.hcService.getBloodInventory(id);
  }

  @Put(':id/blood-inventory/update')
  async updateInventory(@Request() req, @Param('id') id: string, @Body() inventory: any) {
    this.checkAccess(req, id);
    return this.hcService.updateBloodInventory(id, inventory);
  }
}

import { Controller, Get, Post, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { InquiriesService } from './inquiries.service';
import { CreateInquiryDto, UpdateInquiryStatusDto, QueryInquiriesDto } from './inquiries.dto';

@Controller()
export class InquiriesController {
  constructor(private readonly inquiriesService: InquiriesService) {}

  // 1. PUBLIC ENDPOINT (Used by Landing Website) - No Auth Required
  @Post('public/inquiries')
  async createPublicInquiry(@Body() dto: CreateInquiryDto) {
    return this.inquiriesService.create(dto);
  }

  // 2. SUPER ADMIN ENDPOINTS (View & Manage Website Inquiries)
  @Get('super-admin/inquiries')
  async getSuperAdminInquiries(@Query() query: QueryInquiriesDto) {
    return this.inquiriesService.findAll(query);
  }

  @Get('super-admin/inquiries/stats')
  async getInquiriesStats() {
    return this.inquiriesService.getStats();
  }

  @Get('super-admin/inquiries/:id')
  async getInquiryById(@Param('id') id: string) {
    return this.inquiriesService.findOne(id);
  }

  @Patch('super-admin/inquiries/:id/status')
  async updateStatus(@Param('id') id: string, @Body() dto: UpdateInquiryStatusDto) {
    return this.inquiriesService.updateStatus(id, dto);
  }

  @Delete('super-admin/inquiries/:id')
  async deleteInquiry(@Param('id') id: string) {
    return this.inquiriesService.remove(id);
  }
}

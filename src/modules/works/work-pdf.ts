import { Body, Controller, ForbiddenException, Get, NotFoundException, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { InjectModel, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { createCanvas } from 'canvas';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { FeatureGuard } from '../../common/guards/feature.guard';
import { RequireFeature } from '../../common/decorators/feature.decorator';
import { FeatureKey } from '../../shared/types';
import { User } from '../users/user.schema';
import { AdminUser } from '../admin-users/admin-user.schema';
import { Work } from './work.schema';

@Schema({ timestamps: true })
export class WorkPdfRequest {
  @Prop({ type: Types.ObjectId, required: true }) tenantId: Types.ObjectId;
  @Prop({ type: Types.ObjectId, required: true }) workId: Types.ObjectId;
  @Prop({ type: Types.ObjectId, ref: User.name, required: true }) userId: Types.ObjectId;
  @Prop({ required: true }) epic: string;
  @Prop({ default: '' }) userName?: string;
  @Prop({ default: '' }) mobile?: string;
  @Prop({ default: '' }) workTitle?: string;
  @Prop({ default: '' }) category?: string;
  @Prop({ type: Types.ObjectId, ref: 'Area', default: null }) areaId?: Types.ObjectId;
  @Prop({ default: '' }) areaName?: string;
  @Prop({ required: true }) status: string;
  @Prop({ required: true }) open: boolean;
  @Prop({ type: Types.ObjectId }) reviewedBy?: Types.ObjectId;
  @Prop() issuedAt?: Date;
  @Prop({ select: false }) livePhotoData?: string;
  @Prop() latitude?: number;
  @Prop() longitude?: number;
  @Prop({ default: '' }) locationName?: string;
  @Prop({ default: '' }) formattedAddress?: string;
  @Prop() locationAccuracyMeters?: number;
  @Prop() verificationCapturedAt?: Date;
}

export const WorkPdfSchema = SchemaFactory.createForClass(WorkPdfRequest);
WorkPdfSchema.index({ tenantId: 1, workId: 1, userId: 1 }, {
  unique: true, partialFilterExpression: { open: true },
});
WorkPdfSchema.index({ tenantId: 1, workId: 1, createdAt: -1 });

async function reverseGeocode(latitude: number, longitude: number) {
  const key = process.env.GOOGLE_MAPS_API_KEY || process.env.VITE_GOOGLE_MAPS_API_KEY;
  if (!key) return null;
  try {
    const url = new URL('https://maps.googleapis.com/maps/api/geocode/json');
    url.searchParams.set('latlng', `${latitude},${longitude}`);
    url.searchParams.set('language', 'hi');
    url.searchParams.set('region', 'in');
    url.searchParams.set('key', key);
    const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) return null;
    const result = await response.json() as {
      status?: string;
      results?: Array<{ formatted_address?: string; address_components?: Array<{ long_name: string; types: string[] }> }>;
    };
    const first = result.status === 'OK' ? result.results?.[0] : null;
    if (!first) return null;
    const areaTypes = [
      'neighborhood', 'sublocality_level_1', 'sublocality', 'locality',
      'postal_town', 'administrative_area_level_3', 'administrative_area_level_2',
    ];
    const area = areaTypes
      .map((type) => first.address_components?.find((component) => component.types.includes(type))?.long_name)
      .find(Boolean);
    return {
      locationName: area || first.formatted_address || '',
      formattedAddress: first.formatted_address || area || '',
    };
  } catch {
    return null;
  }
}

async function report(work: Work) {
  const canvas = createCanvas(595, 842, 'pdf');
  const ctx = canvas.getContext('2d');
  const left = 42;
  const right = 553;
  const pageBottom = 790;
  let y = 0;
  let page = 1;

  const printable = (value: unknown): string => {
    if (value === undefined || value === null || value === '') return '';
    if (value instanceof Date) return value.toLocaleDateString('en-IN');
    if (typeof value === 'object') return JSON.stringify(value);
    return String(value);
  };
  const displayDate = (value: unknown): string => {
    const raw = printable(value);
    if (!raw) return '';
    const match = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
    return match ? `${match[3]}/${match[2]}/${match[1]}` : raw;
  };

  function pageHeader() {
    ctx.fillStyle = '#163b56';
    ctx.fillRect(0, 0, 595, 82);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 19px sans-serif';
    ctx.fillText('DEVELOPMENT WORK REPORT', left, 42);
    ctx.font = '11px sans-serif';
    ctx.fillStyle = '#dbeafe';
    ctx.fillText('Project information and progress details', left, 66);
    y = 101;
  }
  function pageFooter() {
    ctx.strokeStyle = '#d7e0e7';
    ctx.beginPath();
    ctx.moveTo(left, 811);
    ctx.lineTo(right, 811);
    ctx.stroke();
    ctx.fillStyle = '#718096';
    ctx.font = '10px sans-serif';
    ctx.fillText('Development Work Report', left, 829);
    ctx.textAlign = 'right';
    ctx.fillText(`Page ${page}`, right, 829);
    ctx.textAlign = 'left';
  }
  function nextPage() {
    pageFooter();
    ctx.addPage();
    page += 1;
    pageHeader();
  }
  function ensureRoom(height: number) {
    if (y + height > pageBottom) nextPage();
  }
  function section(title: string) {
    ensureRoom(75);
    ctx.fillStyle = '#eaf2f7';
    ctx.fillRect(left, y, right - left, 22);
    ctx.fillStyle = '#163b56';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText(title.toUpperCase(), left + 10, y + 15);
    y += 30;
  }
  function wrappedLines(value: string, maxWidth: number, font: string) {
    ctx.font = font;
    const lines: string[] = [];
    for (const paragraph of value.split(/\r?\n/)) {
      let row = '';
      for (const word of paragraph.split(/\s+/)) {
        let candidate = row ? `${row} ${word}` : word;
        if (row && ctx.measureText(candidate).width > maxWidth) {
          lines.push(row);
          row = word;
          continue;
        }
        while (!row && ctx.measureText(candidate).width > maxWidth && candidate.length > 1) {
          let splitAt = candidate.length - 1;
          while (splitAt > 1 && ctx.measureText(candidate.slice(0, splitAt)).width > maxWidth) splitAt -= 1;
          lines.push(candidate.slice(0, splitAt));
          candidate = candidate.slice(splitAt);
        }
        row = candidate;
      }
      if (row) lines.push(row);
    }
    return lines;
  }
  function fieldGrid(entries: Array<[string, unknown]>) {
    const visible = entries.map(([label, value]) => [label, printable(value)] as const)
      .filter(([, value]) => value.length > 0);
    const tableWidth = right - left;
    const labelWidth = 86;
    const pairWidth = tableWidth / 2;
    let rowNumber = 0;
    for (let index = 0; index < visible.length;) {
      const row = visible.slice(index, index + 2);
      const cells = row.map(([label, value]) => ({
        label,
        lines: wrappedLines(value, pairWidth - labelWidth - 16, '10.5px sans-serif'),
      }));
      const height = Math.max(31, ...cells.map((cell) => 14 + cell.lines.length * 12));
      ensureRoom(height + 1);
      if (rowNumber % 2 === 0) {
        ctx.fillStyle = '#f5f8fb';
        ctx.fillRect(left, y, tableWidth, height);
      }
      cells.forEach((cell, cellIndex) => {
        const x = left + cellIndex * pairWidth;
        ctx.fillStyle = '#eaf0f5';
        ctx.fillRect(x, y, labelWidth, height);
        ctx.strokeStyle = '#d5dfe8';
        ctx.lineWidth = 0.6;
        ctx.strokeRect(x, y, labelWidth, height);
        ctx.strokeRect(x + labelWidth, y, pairWidth - labelWidth, height);
        ctx.fillStyle = '#526579';
        ctx.font = 'bold 8px sans-serif';
        ctx.fillText(cell.label.toUpperCase(), x + 6, y + 12, labelWidth - 12);
        ctx.fillStyle = '#152c40';
        ctx.font = '10.5px sans-serif';
        cell.lines.forEach((line, lineIndex) => ctx.fillText(line, x + labelWidth + 8, y + 13 + lineIndex * 12, pairWidth - labelWidth - 16));
      });
      if (row.length === 1) {
        const x = left + pairWidth;
        ctx.fillStyle = '#eaf0f5';
        ctx.fillRect(x, y, labelWidth, height);
        ctx.strokeStyle = '#d5dfe8';
        ctx.strokeRect(x, y, labelWidth, height);
        ctx.strokeRect(x + labelWidth, y, pairWidth - labelWidth, height);
      }
      y += height;
      rowNumber += 1;
      index += row.length;
    }
  }
  function fullWidthField(label: string, value: unknown) {
    const text = printable(value);
    if (!text) return;
    const labelWidth = 110;
    const lines = wrappedLines(text, right - left - labelWidth - 16, '10.5px sans-serif');
    const height = Math.max(34, 14 + lines.length * 12);
    ensureRoom(height + 1);
    ctx.fillStyle = '#eaf0f5';
    ctx.fillRect(left, y, labelWidth, height);
    ctx.fillStyle = '#f5f8fb';
    ctx.fillRect(left + labelWidth, y, right - left - labelWidth, height);
    ctx.strokeStyle = '#d5dfe8';
    ctx.lineWidth = 0.6;
    ctx.strokeRect(left, y, labelWidth, height);
    ctx.strokeRect(left + labelWidth, y, right - left - labelWidth, height);
    ctx.fillStyle = '#526579';
    ctx.font = 'bold 8px sans-serif';
    ctx.fillText(label.toUpperCase(), left + 6, y + 13, labelWidth - 12);
    ctx.fillStyle = '#152c40';
    ctx.font = '10.5px sans-serif';
    lines.forEach((line, lineIndex) => ctx.fillText(line, left + labelWidth + 8, y + 13 + lineIndex * 12, right - left - labelWidth - 16));
    y += height;
  }
  pageHeader();
  ctx.fillStyle = '#152c40';
  ctx.font = 'bold 17px sans-serif';
  const title = printable(work.title) || 'Development Work';
  ctx.fillText(title, left, y, right - left);
  y += 29;

  section('Work overview');
  const populatedArea = (work as any).areaId;
  const complaint = (work as any).complaintId;
  fieldGrid([
    ['Status', work.status],
    ['Category', work.category],
    ['Area', populatedArea?.name || populatedArea],
    ['Location', work.location],
    ['Budget', work.budget ? `₹ ${work.budget}` : ''],
    ['Public app visibility', work.isPublished ? 'Published' : 'Admin only'],
    ['Linked complaint', complaint?.complaintNumber || complaint?.title || ''],
    ['Complaint title', complaint?.title || ''],
  ]);

  section('Schedule');
  fieldGrid([
    ['Complaint received', displayDate(work.complaintDate)],
    ['Work start date', displayDate(work.startDate)],
    ['Work end date', displayDate(work.endDate)],
  ]);

  section('Work details');
  fullWidthField('Description / work scope', work.description);

  const photos = Array.isArray(work.images) ? work.images : [];
  const beforeAfter = work.beforeAfter || {};
  const before = Array.isArray(beforeAfter.before) ? beforeAfter.before : [];
  const after = Array.isArray(beforeAfter.after) ? beforeAfter.after : [];
  if (photos.length || before.length || after.length) {
    section('Attachments');
    fieldGrid([
      ['Work photos', `${photos.length} attached (not shown in this PDF)`],
      ['Before photos', `${before.length} attached (not shown in this PDF)`],
      ['After photos', `${after.length} attached (not shown in this PDF)`],
    ]);
  }

  pageFooter();
  return canvas.toBuffer().toString('base64');
}

type PdfSession = {
  tenant: { _id: Types.ObjectId };
  user: { tenantId: string; sub: string; role: string; isSuperAdmin?: boolean; isImpersonated?: boolean };
};

@Controller('works/:id/pdf')
@UseGuards(JwtAuthGuard, FeatureGuard)
@RequireFeature(FeatureKey.WORKS)
export class WorkPdfController {
  constructor(
    @InjectModel(Work.name) private works: Model<Work>,
    @InjectModel(User.name) private users: Model<User>,
    @InjectModel(AdminUser.name) private admins: Model<AdminUser>,
    @InjectModel(WorkPdfRequest.name) private requests: Model<WorkPdfRequest>,
  ) {}

  private async authorize(req: PdfSession, admin: boolean) {
    const tenantId = req.tenant._id;
    const user = req.user;
    if (String(tenantId) !== user.tenantId) throw new ForbiddenException('Sign in to the correct tenant');
    if (user.isSuperAdmin || user.isImpersonated) throw new ForbiddenException('Direct tenant login required');
    if (admin) {
      const roles = ['admin', 'tenant_admin', 'owner', 'leader'];
      const allowed = (role: string) => roles.includes(role?.trim().toLowerCase());
      if (!allowed(user.role)) throw new ForbiddenException('Tenant admin access required');
      const account = await this.admins.findById(user.sub)
        .select('tenantId role isActive isSuperAdmin').lean();
      if (!account?.isActive || account.isSuperAdmin || String(account.tenantId) !== user.tenantId ||
          !allowed(account.role)) {
        throw new ForbiddenException('Active tenant admin account required');
      }
    }
    return tenantId;
  }

  private async scope(req: PdfSession, id: string, admin: boolean) {
    const tenantId = await this.authorize(req, admin);
    if (!Types.ObjectId.isValid(id)) throw new NotFoundException();
    const work = await this.works.findOne({ _id: id, tenantId, ...(!admin && { isPublished: true }) })
      .select('+complaintId')
      .populate('areaId', 'name')
      .populate('complaintId', 'complaintNumber title');
    if (!work) throw new NotFoundException('Work not found');
    return { work, filter: { tenantId, workId: work._id } };
  }

  private async voter(req: PdfSession) {
    if (req.user.role !== 'citizen') throw new ForbiddenException();
    const user = await this.users.findOne({
      _id: req.user.sub, tenantId: req.tenant._id, isActive: true, status: 'active',
    }).select('voterId name mobile');
    if (!user?.voterId) throw new ForbiddenException('Add your voter ID in your profile first');
    return { userId: user._id, epic: user.voterId, userName: user.name || '', mobile: user.mobile || '' };
  }

  @Get('settings')
  async summary(@Req() req: PdfSession, @Param('id') id: string) {
    if (id !== 'all') throw new NotFoundException();
    const tenantId = await this.authorize(req, true);
    const [counts] = await this.works.aggregate([
      { $match: { tenantId: new Types.ObjectId(tenantId) } },
      { $group: { _id: null, total: { $sum: 1 }, enabled: { $sum: { $cond: ['$pdfEnabled', 1, 0] } } } },
    ]);
    return { total: counts?.total ?? 0, enabled: counts?.enabled ?? 0 };
  }

  @Patch('settings')
  async settings(@Req() req: PdfSession, @Param('id') id: string, @Body('enabled') enabled: boolean) {
    if (typeof enabled !== 'boolean') throw new ForbiddenException('Expected a boolean setting');
    if (id === 'all') {
      const tenantId = await this.authorize(req, true);
      const result = await this.works.updateMany({ tenantId }, { $set: { pdfEnabled: enabled } });
      return { enabled, total: result.matchedCount };
    }
    const { filter } = await this.scope(req, id, true);
    const result = await this.works.updateOne(
      { _id: filter.workId, tenantId: filter.tenantId }, { $set: { pdfEnabled: enabled } },
    );
    if (!result.matchedCount) throw new NotFoundException('Work not found');
    return { enabled };
  }

  @Post('request')
  async request(@Req() req: PdfSession, @Param('id') id: string,
    @Body() verification: { livePhotoData?: string; latitude?: number; longitude?: number; accuracyMeters?: number }) {
    const { work, filter } = await this.scope(req, id, false);
    if (!work.pdfEnabled) throw new ForbiddenException('PDF downloads are disabled');
    const voter = await this.voter(req);
    const image = verification?.livePhotoData || '';
    if (!/^data:image\/(jpeg|jpg|png);base64,[A-Za-z0-9+/=]+$/.test(image) || image.length > 1_500_000) {
      throw new ForbiddenException('Capture a live photo before requesting the PDF');
    }
    const { latitude, longitude, accuracyMeters } = verification;
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude) ||
        latitude! < -90 || latitude! > 90 || longitude! < -180 || longitude! > 180 ||
        !Number.isFinite(accuracyMeters) || accuracyMeters! < 0 || accuracyMeters! > 500) {
      throw new ForbiddenException('Enable precise location and try again');
    }
    const resolvedLocation = await reverseGeocode(latitude!, longitude!);
    const area = (work.areaId as any)?.name || '';
    const key = { ...filter, userId: voter.userId, open: true };
    // If the account's voter ID changed, close the older open activity record.
    await this.requests.updateOne({ ...key, epic: { $ne: voter.epic } }, { $set: { open: false, status: 'revoked' } });
    const item = await this.requests.findOneAndUpdate(key,
      { $set: { ...voter, workTitle: work.title, category: work.category,
        areaId: (work.areaId as any)?._id || work.areaId, areaName: area,
        locationName: resolvedLocation?.locationName || '',
        formattedAddress: resolvedLocation?.formattedAddress || '',
        livePhotoData: image, latitude, longitude,
        locationAccuracyMeters: accuracyMeters, verificationCapturedAt: new Date(),
        status: 'ready', open: true },
        $setOnInsert: { createdAt: new Date() } }, { upsert: true, new: true });
    return { status: item.status };
  }

  @Get('status')
  async status(@Req() req: PdfSession, @Param('id') id: string) {
    const { work, filter } = await this.scope(req, id, false);
    if (!work.pdfEnabled) return { status: 'disabled' };
    const voter = await this.voter(req);
    const item = await this.requests.findOne({ ...filter, userId: voter.userId, epic: voter.epic }).sort({ createdAt: -1 });
    return { status: item?.status || 'none' };
  }

  @Get('requests')
  async list(@Req() req: PdfSession, @Param('id') id: string,
    @Query('page') pageValue?: string, @Query('limit') limitValue?: string) {
    const tenantId = await this.authorize(req, false);
    const adminRoles = ['admin', 'tenant_admin', 'owner', 'leader'];
    const isAdmin = adminRoles.includes(req.user.role?.trim().toLowerCase());
    const filter: any = { tenantId };
    if (!isAdmin) {
      if (req.user.role === 'citizen' || req.user.isSuperAdmin || req.user.isImpersonated) {
        throw new ForbiddenException('Assigned area and category staff access only');
      }
      const staff = await this.admins.findOne({ _id: req.user.sub, tenantId, isActive: true })
        .select('role departments department assignedAreaId isSuperAdmin').lean() as any;
      const departments = Array.isArray(staff?.departments) && staff.departments.length
        ? staff.departments : (staff?.department ? [staff.department] : []);
      if (!staff || staff.isSuperAdmin || !staff.assignedAreaId || !departments.length) {
        throw new ForbiddenException('Assigned area and category staff access only');
      }
      filter.areaId = staff.assignedAreaId;
      filter.category = { $in: departments.map((department: string) =>
        new RegExp(`^${department.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i')) };
    } else {
      await this.authorize(req, true);
    }
    if (id !== 'all') {
      if (!Types.ObjectId.isValid(id)) throw new NotFoundException();
      const work = await this.works.findOne({ _id: id, tenantId }).populate('areaId', 'name');
      if (!work) throw new NotFoundException('Work not found');
      if (!isAdmin) {
        const areaId = (work.areaId as any)?._id || work.areaId;
        const staffAreaId = filter.areaId;
        const staffCategories = filter.category.$in as RegExp[];
        const hasCategory = staffCategories.some((category) => category.test(work.category));
        if (String(staffAreaId) !== String(areaId) || !hasCategory) {
          throw new ForbiddenException('This work is outside your assigned area or category');
        }
      }
      return this.requests.find({ ...filter, workId: work._id })
        .select('epic userName mobile workTitle category areaId areaName status createdAt issuedAt latitude longitude locationName formattedAddress locationAccuracyMeters verificationCapturedAt +livePhotoData')
        .sort({ createdAt: -1 });
    }

    const page = Math.max(1, Number.parseInt(pageValue || '1', 10) || 1);
    const limit = Math.min(100, Math.max(1, Number.parseInt(limitValue || '25', 10) || 25));
    filter.status = 'issued';
    const [total, items] = await Promise.all([
      this.requests.countDocuments(filter),
      this.requests.find(filter)
        .select('workId epic userName mobile workTitle category areaId areaName status createdAt issuedAt latitude longitude locationName formattedAddress locationAccuracyMeters verificationCapturedAt')
        .sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    ]);
    return { total, page, limit, items };
  }

  @Patch('requests/:requestId')
  async review(@Req() req: PdfSession, @Param('id') id: string,
    @Param('requestId') requestId: string, @Body('status') status: string) {
    const { work, filter } = await this.scope(req, id, true);
    if (!work.pdfEnabled && status === 'approved') throw new ForbiddenException('Enable PDF downloads first');
    if (!Types.ObjectId.isValid(requestId) || !['approved', 'rejected', 'revoked'].includes(status)) {
      throw new ForbiddenException();
    }
    const result = await this.requests.updateOne({
      ...filter, _id: requestId, open: true, status: status === 'revoked' ? 'approved' : 'pending',
    }, { $set: { status, open: status === 'approved', reviewedBy: req.user.sub } });
    if (!result.modifiedCount) throw new NotFoundException('Request is no longer available');
    return { status };
  }

  @Post('download')
  async download(@Req() req: PdfSession, @Param('id') id: string) {
    const admin = req.user.role !== 'citizen';
    const { work, filter } = await this.scope(req, id, admin);
    if (admin) return { pdf: await report(work) };
    if (!work.pdfEnabled) throw new ForbiddenException('PDF downloads are disabled');
    const { userId, epic } = await this.voter(req);
    const key = { ...filter, userId, epic, open: true, status: { $in: ['ready', 'approved'] } };
    const approval = await this.requests.exists(key);
    if (!approval) throw new ForbiddenException('Capture a live photo and location before downloading');
    const pdf = await report(work);
    const result = await this.requests.updateOne({ ...key, _id: approval._id },
      { $set: { open: false, status: 'issued', issuedAt: new Date() } });
    if (!result.modifiedCount) throw new ForbiddenException('Approval expired');
    return { pdf };
  }
}

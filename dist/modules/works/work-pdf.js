"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkPdfController = exports.WorkPdfSchema = exports.WorkPdfRequest = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const canvas_1 = require("canvas");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const feature_guard_1 = require("../../common/guards/feature.guard");
const feature_decorator_1 = require("../../common/decorators/feature.decorator");
const types_1 = require("../../shared/types");
const user_schema_1 = require("../users/user.schema");
const admin_user_schema_1 = require("../admin-users/admin-user.schema");
const work_schema_1 = require("./work.schema");
let WorkPdfRequest = class WorkPdfRequest {
};
exports.WorkPdfRequest = WorkPdfRequest;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], WorkPdfRequest.prototype, "tenantId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], WorkPdfRequest.prototype, "workId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: user_schema_1.User.name, required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], WorkPdfRequest.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], WorkPdfRequest.prototype, "epic", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], WorkPdfRequest.prototype, "userName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], WorkPdfRequest.prototype, "mobile", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], WorkPdfRequest.prototype, "workTitle", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], WorkPdfRequest.prototype, "category", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Area', default: null }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], WorkPdfRequest.prototype, "areaId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], WorkPdfRequest.prototype, "areaName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], WorkPdfRequest.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Boolean)
], WorkPdfRequest.prototype, "open", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], WorkPdfRequest.prototype, "reviewedBy", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], WorkPdfRequest.prototype, "issuedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ select: false }),
    __metadata("design:type", String)
], WorkPdfRequest.prototype, "livePhotoData", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], WorkPdfRequest.prototype, "latitude", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], WorkPdfRequest.prototype, "longitude", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], WorkPdfRequest.prototype, "locationName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], WorkPdfRequest.prototype, "formattedAddress", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], WorkPdfRequest.prototype, "locationAccuracyMeters", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], WorkPdfRequest.prototype, "verificationCapturedAt", void 0);
exports.WorkPdfRequest = WorkPdfRequest = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], WorkPdfRequest);
exports.WorkPdfSchema = mongoose_1.SchemaFactory.createForClass(WorkPdfRequest);
exports.WorkPdfSchema.index({ tenantId: 1, workId: 1, userId: 1 }, {
    unique: true, partialFilterExpression: { open: true },
});
exports.WorkPdfSchema.index({ tenantId: 1, workId: 1, createdAt: -1 });
async function reverseGeocode(latitude, longitude) {
    const key = process.env.GOOGLE_MAPS_API_KEY || process.env.VITE_GOOGLE_MAPS_API_KEY;
    if (!key)
        return null;
    try {
        const url = new URL('https://maps.googleapis.com/maps/api/geocode/json');
        url.searchParams.set('latlng', `${latitude},${longitude}`);
        url.searchParams.set('language', 'hi');
        url.searchParams.set('region', 'in');
        url.searchParams.set('key', key);
        const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
        if (!response.ok)
            return null;
        const result = await response.json();
        const first = result.status === 'OK' ? result.results?.[0] : null;
        if (!first)
            return null;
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
    }
    catch {
        return null;
    }
}
async function report(work) {
    const canvas = (0, canvas_1.createCanvas)(595, 842, 'pdf');
    const ctx = canvas.getContext('2d');
    const left = 42;
    const right = 553;
    const pageBottom = 790;
    let y = 0;
    let page = 1;
    const printable = (value) => {
        if (value === undefined || value === null || value === '')
            return '';
        if (value instanceof Date)
            return value.toLocaleDateString('en-IN');
        if (typeof value === 'object')
            return JSON.stringify(value);
        return String(value);
    };
    const displayDate = (value) => {
        const raw = printable(value);
        if (!raw)
            return '';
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
    function ensureRoom(height) {
        if (y + height > pageBottom)
            nextPage();
    }
    function section(title) {
        ensureRoom(75);
        ctx.fillStyle = '#eaf2f7';
        ctx.fillRect(left, y, right - left, 22);
        ctx.fillStyle = '#163b56';
        ctx.font = 'bold 11px sans-serif';
        ctx.fillText(title.toUpperCase(), left + 10, y + 15);
        y += 30;
    }
    function wrappedLines(value, maxWidth, font) {
        ctx.font = font;
        const lines = [];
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
                    while (splitAt > 1 && ctx.measureText(candidate.slice(0, splitAt)).width > maxWidth)
                        splitAt -= 1;
                    lines.push(candidate.slice(0, splitAt));
                    candidate = candidate.slice(splitAt);
                }
                row = candidate;
            }
            if (row)
                lines.push(row);
        }
        return lines;
    }
    function fieldGrid(entries) {
        const visible = entries.map(([label, value]) => [label, printable(value)])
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
    function fullWidthField(label, value) {
        const text = printable(value);
        if (!text)
            return;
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
    const populatedArea = work.areaId;
    const complaint = work.complaintId;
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
let WorkPdfController = class WorkPdfController {
    constructor(works, users, admins, requests) {
        this.works = works;
        this.users = users;
        this.admins = admins;
        this.requests = requests;
    }
    async authorize(req, admin) {
        const tenantId = req.tenant._id;
        const user = req.user;
        if (String(tenantId) !== user.tenantId)
            throw new common_1.ForbiddenException('Sign in to the correct tenant');
        if (user.isSuperAdmin || user.isImpersonated)
            throw new common_1.ForbiddenException('Direct tenant login required');
        if (admin) {
            const roles = ['admin', 'tenant_admin', 'owner', 'leader'];
            const allowed = (role) => roles.includes(role?.trim().toLowerCase());
            if (!allowed(user.role))
                throw new common_1.ForbiddenException('Tenant admin access required');
            const account = await this.admins.findById(user.sub)
                .select('tenantId role isActive isSuperAdmin').lean();
            if (!account?.isActive || account.isSuperAdmin || String(account.tenantId) !== user.tenantId ||
                !allowed(account.role)) {
                throw new common_1.ForbiddenException('Active tenant admin account required');
            }
        }
        return tenantId;
    }
    async scope(req, id, admin) {
        const tenantId = await this.authorize(req, admin);
        if (!mongoose_2.Types.ObjectId.isValid(id))
            throw new common_1.NotFoundException();
        const work = await this.works.findOne({ _id: id, tenantId, ...(!admin && { isPublished: true }) })
            .select('+complaintId')
            .populate('areaId', 'name')
            .populate('complaintId', 'complaintNumber title');
        if (!work)
            throw new common_1.NotFoundException('Work not found');
        return { work, filter: { tenantId, workId: work._id } };
    }
    async voter(req) {
        if (req.user.role !== 'citizen')
            throw new common_1.ForbiddenException();
        const user = await this.users.findOne({
            _id: req.user.sub, tenantId: req.tenant._id, isActive: true, status: 'active',
        }).select('voterId name mobile');
        if (!user?.voterId)
            throw new common_1.ForbiddenException('Add your voter ID in your profile first');
        return { userId: user._id, epic: user.voterId, userName: user.name || '', mobile: user.mobile || '' };
    }
    async summary(req, id) {
        if (id !== 'all')
            throw new common_1.NotFoundException();
        const tenantId = await this.authorize(req, true);
        const [counts] = await this.works.aggregate([
            { $match: { tenantId: new mongoose_2.Types.ObjectId(tenantId) } },
            { $group: { _id: null, total: { $sum: 1 }, enabled: { $sum: { $cond: ['$pdfEnabled', 1, 0] } } } },
        ]);
        return { total: counts?.total ?? 0, enabled: counts?.enabled ?? 0 };
    }
    async settings(req, id, enabled) {
        if (typeof enabled !== 'boolean')
            throw new common_1.ForbiddenException('Expected a boolean setting');
        if (id === 'all') {
            const tenantId = await this.authorize(req, true);
            const result = await this.works.updateMany({ tenantId }, { $set: { pdfEnabled: enabled } });
            return { enabled, total: result.matchedCount };
        }
        const { filter } = await this.scope(req, id, true);
        const result = await this.works.updateOne({ _id: filter.workId, tenantId: filter.tenantId }, { $set: { pdfEnabled: enabled } });
        if (!result.matchedCount)
            throw new common_1.NotFoundException('Work not found');
        return { enabled };
    }
    async request(req, id, verification) {
        const { work, filter } = await this.scope(req, id, false);
        if (!work.pdfEnabled)
            throw new common_1.ForbiddenException('PDF downloads are disabled');
        const voter = await this.voter(req);
        const image = verification?.livePhotoData || '';
        if (!/^data:image\/(jpeg|jpg|png);base64,[A-Za-z0-9+/=]+$/.test(image) || image.length > 1_500_000) {
            throw new common_1.ForbiddenException('Capture a live photo before requesting the PDF');
        }
        const { latitude, longitude, accuracyMeters } = verification;
        if (!Number.isFinite(latitude) || !Number.isFinite(longitude) ||
            latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180 ||
            !Number.isFinite(accuracyMeters) || accuracyMeters < 0 || accuracyMeters > 500) {
            throw new common_1.ForbiddenException('Enable precise location and try again');
        }
        const resolvedLocation = await reverseGeocode(latitude, longitude);
        const area = work.areaId?.name || '';
        const key = { ...filter, userId: voter.userId, open: true };
        await this.requests.updateOne({ ...key, epic: { $ne: voter.epic } }, { $set: { open: false, status: 'revoked' } });
        const item = await this.requests.findOneAndUpdate(key, { $set: { ...voter, workTitle: work.title, category: work.category,
                areaId: work.areaId?._id || work.areaId, areaName: area,
                locationName: resolvedLocation?.locationName || '',
                formattedAddress: resolvedLocation?.formattedAddress || '',
                livePhotoData: image, latitude, longitude,
                locationAccuracyMeters: accuracyMeters, verificationCapturedAt: new Date(),
                status: 'ready', open: true },
            $setOnInsert: { createdAt: new Date() } }, { upsert: true, new: true });
        return { status: item.status };
    }
    async status(req, id) {
        const { work, filter } = await this.scope(req, id, false);
        if (!work.pdfEnabled)
            return { status: 'disabled' };
        const voter = await this.voter(req);
        const item = await this.requests.findOne({ ...filter, userId: voter.userId, epic: voter.epic }).sort({ createdAt: -1 });
        return { status: item?.status || 'none' };
    }
    async list(req, id, pageValue, limitValue) {
        const tenantId = await this.authorize(req, false);
        const adminRoles = ['admin', 'tenant_admin', 'owner', 'leader'];
        const isAdmin = adminRoles.includes(req.user.role?.trim().toLowerCase());
        const filter = { tenantId };
        if (!isAdmin) {
            if (req.user.role === 'citizen' || req.user.isSuperAdmin || req.user.isImpersonated) {
                throw new common_1.ForbiddenException('Assigned area and category staff access only');
            }
            const staff = await this.admins.findOne({ _id: req.user.sub, tenantId, isActive: true })
                .select('role departments department assignedAreaId isSuperAdmin').lean();
            const departments = Array.isArray(staff?.departments) && staff.departments.length
                ? staff.departments : (staff?.department ? [staff.department] : []);
            if (!staff || staff.isSuperAdmin || !staff.assignedAreaId || !departments.length) {
                throw new common_1.ForbiddenException('Assigned area and category staff access only');
            }
            filter.areaId = staff.assignedAreaId;
            filter.category = { $in: departments.map((department) => new RegExp(`^${department.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i')) };
        }
        else {
            await this.authorize(req, true);
        }
        if (id !== 'all') {
            if (!mongoose_2.Types.ObjectId.isValid(id))
                throw new common_1.NotFoundException();
            const work = await this.works.findOne({ _id: id, tenantId }).populate('areaId', 'name');
            if (!work)
                throw new common_1.NotFoundException('Work not found');
            if (!isAdmin) {
                const areaId = work.areaId?._id || work.areaId;
                const staffAreaId = filter.areaId;
                const staffCategories = filter.category.$in;
                const hasCategory = staffCategories.some((category) => category.test(work.category));
                if (String(staffAreaId) !== String(areaId) || !hasCategory) {
                    throw new common_1.ForbiddenException('This work is outside your assigned area or category');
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
    async review(req, id, requestId, status) {
        const { work, filter } = await this.scope(req, id, true);
        if (!work.pdfEnabled && status === 'approved')
            throw new common_1.ForbiddenException('Enable PDF downloads first');
        if (!mongoose_2.Types.ObjectId.isValid(requestId) || !['approved', 'rejected', 'revoked'].includes(status)) {
            throw new common_1.ForbiddenException();
        }
        const result = await this.requests.updateOne({
            ...filter, _id: requestId, open: true, status: status === 'revoked' ? 'approved' : 'pending',
        }, { $set: { status, open: status === 'approved', reviewedBy: req.user.sub } });
        if (!result.modifiedCount)
            throw new common_1.NotFoundException('Request is no longer available');
        return { status };
    }
    async download(req, id) {
        const admin = req.user.role !== 'citizen';
        const { work, filter } = await this.scope(req, id, admin);
        if (admin)
            return { pdf: await report(work) };
        if (!work.pdfEnabled)
            throw new common_1.ForbiddenException('PDF downloads are disabled');
        const { userId, epic } = await this.voter(req);
        const key = { ...filter, userId, epic, open: true, status: { $in: ['ready', 'approved'] } };
        const approval = await this.requests.exists(key);
        if (!approval)
            throw new common_1.ForbiddenException('Capture a live photo and location before downloading');
        const pdf = await report(work);
        const result = await this.requests.updateOne({ ...key, _id: approval._id }, { $set: { open: false, status: 'issued', issuedAt: new Date() } });
        if (!result.modifiedCount)
            throw new common_1.ForbiddenException('Approval expired');
        return { pdf };
    }
};
exports.WorkPdfController = WorkPdfController;
__decorate([
    (0, common_1.Get)('settings'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], WorkPdfController.prototype, "summary", null);
__decorate([
    (0, common_1.Patch)('settings'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)('enabled')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Boolean]),
    __metadata("design:returntype", Promise)
], WorkPdfController.prototype, "settings", null);
__decorate([
    (0, common_1.Post)('request'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], WorkPdfController.prototype, "request", null);
__decorate([
    (0, common_1.Get)('status'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], WorkPdfController.prototype, "status", null);
__decorate([
    (0, common_1.Get)('requests'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String]),
    __metadata("design:returntype", Promise)
], WorkPdfController.prototype, "list", null);
__decorate([
    (0, common_1.Patch)('requests/:requestId'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Param)('requestId')),
    __param(3, (0, common_1.Body)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String]),
    __metadata("design:returntype", Promise)
], WorkPdfController.prototype, "review", null);
__decorate([
    (0, common_1.Post)('download'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], WorkPdfController.prototype, "download", null);
exports.WorkPdfController = WorkPdfController = __decorate([
    (0, common_1.Controller)('works/:id/pdf'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, feature_guard_1.FeatureGuard),
    (0, feature_decorator_1.RequireFeature)(types_1.FeatureKey.WORKS),
    __param(0, (0, mongoose_1.InjectModel)(work_schema_1.Work.name)),
    __param(1, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __param(2, (0, mongoose_1.InjectModel)(admin_user_schema_1.AdminUser.name)),
    __param(3, (0, mongoose_1.InjectModel)(WorkPdfRequest.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], WorkPdfController);
//# sourceMappingURL=work-pdf.js.map
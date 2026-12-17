"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var BirthdayJob_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.BirthdayJob = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const cron = __importStar(require("node-cron"));
const tenant_schema_1 = require("../tenants/tenant.schema");
const user_schema_1 = require("../users/user.schema");
const voter_schema_1 = require("./voter.schema");
const notifications_service_1 = require("../notifications/notifications.service");
const types_1 = require("../../shared/types");
let BirthdayJob = BirthdayJob_1 = class BirthdayJob {
    constructor(tenants, users, voters, notifications) {
        this.tenants = tenants;
        this.users = users;
        this.voters = voters;
        this.notifications = notifications;
        this.logger = new common_1.Logger(BirthdayJob_1.name);
    }
    onModuleInit() {
        this.task = cron.schedule('0 9 * * *', () => this.run().catch(error => this.logger.error(error)), { timezone: 'Asia/Kolkata' });
    }
    onModuleDestroy() {
        this.task?.destroy();
    }
    async run(now = new Date()) {
        const dateParts = new Intl.DateTimeFormat('en-CA', {
            timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
        }).formatToParts(now);
        const datePart = (type) => dateParts.find(part => part.type === type)?.value || '';
        const today = `${datePart('year')}-${datePart('month')}-${datePart('day')}`;
        const tenants = this.tenants.find({ status: { $in: [types_1.TenantStatus.ACTIVE, types_1.TenantStatus.TRIAL] } }).cursor();
        for await (const tenant of tenants) {
            const recipients = this.users.aggregate([
                { $match: { tenantId: tenant._id, isActive: true, status: { $nin: ['blocked', 'inactive'] } } },
                { $project: { dob: 1, epic: { $toUpper: { $ifNull: ['$voterId', '$customFields.voter_id', '$customFields.voterId', ''] } } } },
                { $match: { epic: { $ne: '' } } },
                { $lookup: {
                        from: this.voters.collection.name,
                        let: { epic: '$epic' },
                        pipeline: [
                            { $match: { tenantId: tenant._id, $expr: { $eq: ['$epicNumber', '$$epic'] } } },
                            { $project: { dob: 1 } },
                        ],
                        as: 'record',
                    } },
                { $project: { dob: { $ifNull: ['$dob', { $first: '$record.dob' }] } } },
                { $match: { dob: { $type: 'date', $lt: now }, $expr: {
                            $eq: [{ $dateToString: { date: '$dob', format: '%m-%d', timezone: 'Asia/Kolkata' } }, today.slice(5)],
                        } } },
            ]).cursor();
            for await (const user of recipients) {
                try {
                    const wish = await this.notifications.create(tenant, {
                        sourceId: 'birthday:' + today.slice(0, 4) + ':' + user._id,
                        category: 'birthday',
                        target: types_1.NotificationTarget.SPECIFIC,
                        targetUserIds: [user._id],
                        title: 'Happy Birthday!',
                        body: 'Wishing you good health, happiness and a wonderful year ahead!',
                    });
                    await this.notifications.send(tenant, wish._id.toString());
                }
                catch (error) {
                    if (error.code !== 11000)
                        this.logger.error(error);
                }
            }
        }
    }
};
exports.BirthdayJob = BirthdayJob;
exports.BirthdayJob = BirthdayJob = BirthdayJob_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(tenant_schema_1.Tenant.name)),
    __param(1, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __param(2, (0, mongoose_1.InjectModel)(voter_schema_1.Voter.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        notifications_service_1.NotificationsService])
], BirthdayJob);
//# sourceMappingURL=birthday.job.js.map
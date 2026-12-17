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
var PollsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PollsService = exports.toObjectId = void 0;
exports.getPollComputedState = getPollComputedState;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const poll_schema_1 = require("./poll.schema");
const user_schema_1 = require("../users/user.schema");
const area_schema_1 = require("../areas/area.schema");
const membership_schema_1 = require("../membership/membership.schema");
const volunteer_schema_1 = require("../volunteers/volunteer.schema");
const admin_user_schema_1 = require("../admin-users/admin-user.schema");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
const firebase_service_1 = require("../notifications/firebase.service");
const notifications_service_1 = require("../notifications/notifications.service");
const types_1 = require("../../shared/types");
const uuid_1 = require("uuid");
const toObjectId = (id) => {
    return mongoose_2.Types.ObjectId.isValid(id) ? new mongoose_2.Types.ObjectId(id) : id;
};
exports.toObjectId = toObjectId;
function getPollComputedState(poll, now = new Date(), isAdmin = false, hasVoted = false) {
    const startsAt = poll.startsAt ? new Date(poll.startsAt) : null;
    const endsAt = poll.endsAt ? new Date(poll.endsAt) : null;
    const resultDeclaredAt = poll.resultDeclaredAt ? new Date(poll.resultDeclaredAt) : null;
    let status = types_1.PollStatus.ACTIVE;
    if (startsAt && now < startsAt) {
        status = types_1.PollStatus.UPCOMING;
    }
    else if (!poll.isActive || (endsAt && now >= endsAt)) {
        status = types_1.PollStatus.CLOSED;
    }
    else {
        status = types_1.PollStatus.ACTIVE;
    }
    const isEnded = status === types_1.PollStatus.CLOSED;
    const isUpcoming = status === types_1.PollStatus.UPCOMING;
    const isOpenForVoting = status === types_1.PollStatus.ACTIVE;
    let isResultDeclared = false;
    let effectiveResultDeclaredAt = resultDeclaredAt;
    if (poll.resultVisibility === types_1.PollResultVisibility.ADMIN_ONLY) {
        isResultDeclared = false;
    }
    else if (poll.resultVisibility === types_1.PollResultVisibility.SCHEDULED_DATE) {
        isResultDeclared = Boolean(resultDeclaredAt && now >= resultDeclaredAt);
    }
    else if (poll.resultVisibility === types_1.PollResultVisibility.AFTER_END) {
        const threshold = resultDeclaredAt || endsAt;
        effectiveResultDeclaredAt = threshold;
        isResultDeclared = Boolean(threshold && now >= threshold) || (!endsAt && !poll.isActive);
    }
    else if (poll.resultVisibility === types_1.PollResultVisibility.AFTER_VOTE) {
        if (resultDeclaredAt && now < resultDeclaredAt) {
            isResultDeclared = false;
        }
        else {
            isResultDeclared = hasVoted;
        }
    }
    else if (poll.resultVisibility === types_1.PollResultVisibility.ALWAYS_PUBLIC) {
        if (resultDeclaredAt && now < resultDeclaredAt) {
            isResultDeclared = false;
        }
        else {
            isResultDeclared = true;
        }
    }
    const canViewResults = isAdmin || isResultDeclared;
    let resultStatus = 'PENDING';
    let resultMessage = '';
    if (isResultDeclared) {
        resultStatus = 'DECLARED';
        resultMessage = 'Poll results have been declared.';
    }
    else if (poll.resultVisibility === types_1.PollResultVisibility.ADMIN_ONLY) {
        resultStatus = 'ADMIN_ONLY';
        resultMessage = 'Poll results are restricted to Campaign Admin only.';
    }
    else if (effectiveResultDeclaredAt && now < effectiveResultDeclaredAt) {
        resultStatus = 'SCHEDULED';
        resultMessage = `Results will be declared on ${effectiveResultDeclaredAt.toLocaleString('en-IN', {
            dateStyle: 'medium',
            timeStyle: 'short',
        })}.`;
    }
    else if (poll.resultVisibility === types_1.PollResultVisibility.AFTER_END) {
        resultStatus = 'SCHEDULED';
        resultMessage = endsAt
            ? `Results will be declared after the poll ends on ${endsAt.toLocaleString('en-IN', {
                dateStyle: 'medium',
                timeStyle: 'short',
            })}.`
            : 'Results will be declared once the poll is closed.';
    }
    else if (poll.resultVisibility === types_1.PollResultVisibility.AFTER_VOTE) {
        resultStatus = 'PENDING';
        resultMessage = 'Results will be revealed after you cast your vote.';
    }
    else {
        resultStatus = 'PENDING';
        resultMessage = 'Results declaration is pending.';
    }
    return {
        status,
        isEnded,
        isUpcoming,
        isOpenForVoting,
        isResultDeclared,
        canViewResults,
        resultDeclaredAt: effectiveResultDeclaredAt,
        resultStatus,
        resultMessage,
    };
}
let PollsService = PollsService_1 = class PollsService {
    constructor(pollModel, voteModel, userModel, areaModel, membershipModel, volunteerModel, adminUserModel, auditLogsService, firebaseService, notificationsService) {
        this.pollModel = pollModel;
        this.voteModel = voteModel;
        this.userModel = userModel;
        this.areaModel = areaModel;
        this.membershipModel = membershipModel;
        this.volunteerModel = volunteerModel;
        this.adminUserModel = adminUserModel;
        this.auditLogsService = auditLogsService;
        this.firebaseService = firebaseService;
        this.notificationsService = notificationsService;
        this.logger = new common_1.Logger(PollsService_1.name);
    }
    async pushToAdmins(tenantId, payload) {
        if (!this.firebaseService?.isReady())
            return;
        try {
            const admins = await this.adminUserModel
                .find({ tenantId, isActive: true, fcmTokens: { $exists: true, $not: { $size: 0 } } })
                .select('fcmTokens').lean();
            const tokens = [];
            for (const admin of admins) {
                for (const tok of admin.fcmTokens || []) {
                    if (tok && !tokens.includes(tok))
                        tokens.push(tok);
                }
            }
            if (tokens.length > 0) {
                await this.firebaseService.sendMulticastPush(tokens, payload).catch(() => { });
            }
        }
        catch { }
    }
    async pushToVoters(tenantId, pollId, payload) {
        if (!this.firebaseService?.isReady())
            return;
        try {
            const votes = await this.voteModel.find({ tenantId, pollId }).select('userId').lean();
            const userIds = votes.map((v) => v.userId);
            if (userIds.length === 0)
                return;
            const users = await this.userModel
                .find({ _id: { $in: userIds }, fcmTokens: { $exists: true, $not: { $size: 0 } } })
                .select('fcmTokens').lean();
            const tokens = [];
            for (const u of users) {
                for (const tok of u.fcmTokens || []) {
                    if (tok && !tokens.includes(tok))
                        tokens.push(tok);
                }
            }
            if (tokens.length > 0) {
                await this.firebaseService.sendMulticastPush(tokens, payload).catch(() => { });
            }
        }
        catch { }
    }
    async seedDefaultPollsIfEmpty(tenant) {
        const count = await this.pollModel.countDocuments({ tenantId: tenant._id });
        if (count > 0)
            return;
        this.logger.log(`Seeding default opinion polls for tenant "${tenant.slug}"...`);
        const samplePolls = [
            {
                tenantId: tenant._id,
                question: 'Which constituency development initiative should be prioritized this quarter?',
                description: 'Voice your priority for the upcoming infrastructure and welfare budget allocation.',
                category: 'Development',
                options: [
                    { optionId: (0, uuid_1.v4)(), text: 'Road widening & solar street lighting network', votes: 0 },
                    { optionId: (0, uuid_1.v4)(), text: 'Modernized primary health center & diagnostic lab', votes: 0 },
                    { optionId: (0, uuid_1.v4)(), text: 'Clean drinking water pipeline & RO water kiosks', votes: 0 },
                    { optionId: (0, uuid_1.v4)(), text: 'Youth sports complex & community digital library', votes: 0 },
                ],
                targetAudience: types_1.PollTargetAudience.ALL,
                resultVisibility: types_1.PollResultVisibility.AFTER_VOTE,
                allowRevote: false,
                isActive: true,
                startsAt: new Date(),
                endsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
                totalVotes: 0,
            },
            {
                tenantId: tenant._id,
                question: 'Are you satisfied with the recent agricultural electricity subsidy rollout?',
                description: 'Feedback for our policy working committee to assess grassroot welfare impact.',
                category: 'Public Policy',
                options: [
                    { optionId: (0, uuid_1.v4)(), text: 'Yes, highly beneficial and timely', votes: 0 },
                    { optionId: (0, uuid_1.v4)(), text: 'Somewhat satisfied, but needs faster disbursement', votes: 0 },
                    { optionId: (0, uuid_1.v4)(), text: 'Not satisfied, requires higher power quota', votes: 0 },
                ],
                targetAudience: types_1.PollTargetAudience.ALL,
                resultVisibility: types_1.PollResultVisibility.ALWAYS_PUBLIC,
                allowRevote: true,
                isActive: true,
                startsAt: new Date(),
                endsAt: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
                totalVotes: 0,
            },
        ];
        await this.pollModel.insertMany(samplePolls);
    }
    async create(tenant, dto) {
        if (!dto.options || dto.options.length < 2) {
            throw new common_1.BadRequestException('A poll must contain at least 2 options');
        }
        const uniqueOptions = Array.from(new Set(dto.options.map((o) => o.trim()))).filter(Boolean);
        if (uniqueOptions.length < 2) {
            throw new common_1.BadRequestException('Options must be unique and non-empty');
        }
        const formattedOptions = uniqueOptions.map((text) => ({
            optionId: (0, uuid_1.v4)(),
            text,
            votes: 0,
        }));
        const startsAt = dto.startsAt ? new Date(dto.startsAt) : new Date();
        let endsAt = undefined;
        if (dto.endsAt) {
            endsAt = new Date(dto.endsAt);
        }
        else if (dto.durationHours) {
            endsAt = new Date(startsAt.getTime() + dto.durationHours * 3600 * 1000);
        }
        else if (dto.durationDays) {
            endsAt = new Date(startsAt.getTime() + dto.durationDays * 86400 * 1000);
        }
        if (endsAt && endsAt <= startsAt) {
            throw new common_1.BadRequestException('End date must be after the start date');
        }
        const durationHours = endsAt
            ? Math.round(((endsAt.getTime() - startsAt.getTime()) / (3600 * 1000)) * 10) / 10
            : (dto.durationHours || (dto.durationDays ? dto.durationDays * 24 : undefined));
        let resultDeclaredAt = undefined;
        let resultVisibility = dto.resultVisibility || types_1.PollResultVisibility.AFTER_END;
        if (dto.resultDeclaredAt) {
            resultDeclaredAt = new Date(dto.resultDeclaredAt);
            if (resultDeclaredAt < startsAt) {
                throw new common_1.BadRequestException('Result declaration date cannot be earlier than poll start date');
            }
            if (!dto.resultVisibility) {
                resultVisibility = types_1.PollResultVisibility.SCHEDULED_DATE;
            }
        }
        else if (resultVisibility === types_1.PollResultVisibility.AFTER_END && endsAt) {
            resultDeclaredAt = endsAt;
        }
        else if (resultVisibility === types_1.PollResultVisibility.SCHEDULED_DATE) {
            resultDeclaredAt = endsAt || new Date(startsAt.getTime() + 24 * 3600 * 1000);
        }
        const targetAreaId = dto.targetAreaId ? new mongoose_2.Types.ObjectId(dto.targetAreaId) : undefined;
        const allowMultipleChoices = Boolean(dto.allowMultipleChoices);
        const maxChoices = allowMultipleChoices
            ? (dto.maxChoices && dto.maxChoices > 0 ? Math.min(dto.maxChoices, formattedOptions.length) : formattedOptions.length)
            : 1;
        const poll = await this.pollModel.create({
            tenantId: tenant._id,
            question: dto.question.trim(),
            description: dto.description || '',
            category: dto.category || 'General',
            options: formattedOptions,
            startsAt,
            endsAt,
            durationHours,
            resultDeclaredAt,
            targetAudience: dto.targetAudience || types_1.PollTargetAudience.ALL,
            targetAreaId,
            targetGender: dto.targetGender || undefined,
            targetMinAge: dto.targetMinAge !== undefined ? dto.targetMinAge : undefined,
            targetMaxAge: dto.targetMaxAge !== undefined ? dto.targetMaxAge : undefined,
            resultVisibility,
            allowRevote: dto.allowRevote ?? false,
            allowMultipleChoices,
            maxChoices,
            isActive: dto.isActive ?? true,
            totalVotes: 0,
        });
        const state = getPollComputedState(poll, new Date(), true);
        return {
            ...poll.toObject(),
            status: state.status,
            isOpenForVoting: state.isOpenForVoting,
            isEnded: state.isEnded,
            isUpcoming: state.isUpcoming,
            isResultDeclared: state.isResultDeclared,
            resultStatus: state.resultStatus,
            resultMessage: state.resultMessage,
        };
    }
    async findAll(tenant, queryDto, user, isAdmin = false) {
        await this.seedDefaultPollsIfEmpty(tenant);
        const filter = { tenantId: tenant._id };
        if (!isAdmin) {
            filter.isActive = true;
        }
        if (queryDto.category) {
            filter.category = queryDto.category;
        }
        if (queryDto.areaId) {
            filter.$or = [{ targetAreaId: null }, { targetAreaId: new mongoose_2.Types.ObjectId(queryDto.areaId) }];
        }
        const now = new Date();
        if (queryDto.status === 'active') {
            filter.isActive = true;
            filter.$and = [
                { $or: [{ startsAt: null }, { startsAt: { $lte: now } }] },
                { $or: [{ endsAt: null }, { endsAt: { $gt: now } }] },
            ];
        }
        else if (queryDto.status === 'upcoming') {
            filter.isActive = true;
            filter.startsAt = { $gt: now };
        }
        else if (queryDto.status === 'ended' || queryDto.status === 'closed') {
            filter.$or = [{ isActive: false }, { endsAt: { $lte: now } }];
        }
        const page = Math.max(1, Number(queryDto.page) || 1);
        const limit = Math.min(100, Math.max(1, Number(queryDto.limit) || 20));
        const skip = (page - 1) * limit;
        const [polls, total] = await Promise.all([
            this.pollModel
                .find(filter)
                .populate('targetAreaId', 'name code')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit),
            this.pollModel.countDocuments(filter),
        ]);
        const userVoteMap = new Map();
        if (user?.sub) {
            const pollIds = polls.map((p) => p._id);
            const userVotes = await this.voteModel.find({
                tenantId: tenant._id,
                userId: new mongoose_2.Types.ObjectId(user.sub),
                pollId: { $in: pollIds },
            });
            userVotes.forEach((v) => {
                const optionIds = v.optionIds?.length ? v.optionIds : (v.optionId ? [v.optionId] : []);
                userVoteMap.set(v.pollId.toString(), {
                    optionId: v.optionId || optionIds[0] || null,
                    optionIds,
                });
            });
        }
        const items = polls.map((p) => {
            const voteInfo = userVoteMap.get(p._id.toString());
            const hasVoted = Boolean(voteInfo);
            const myOptionId = voteInfo?.optionId || null;
            const myOptionIds = voteInfo?.optionIds || (myOptionId ? [myOptionId] : []);
            const state = getPollComputedState(p, now, isAdmin, hasVoted);
            const totalVotes = p.totalVotes || 0;
            let winnerOption = null;
            const options = p.options.map((opt) => {
                if (state.canViewResults) {
                    const percentage = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 1000) / 10 : 0;
                    return {
                        optionId: opt.optionId,
                        text: opt.text,
                        votes: opt.votes,
                        percentage,
                    };
                }
                return {
                    optionId: opt.optionId,
                    text: opt.text,
                };
            });
            if (state.canViewResults && totalVotes > 0) {
                const sorted = [...options].sort((a, b) => (b.votes || 0) - (a.votes || 0));
                winnerOption = sorted[0];
            }
            return {
                _id: p._id,
                question: p.question,
                description: p.description,
                category: p.category,
                options,
                winnerOption,
                totalVotes: state.canViewResults ? totalVotes : undefined,
                targetAudience: p.targetAudience,
                targetArea: p.targetAreaId,
                startsAt: p.startsAt,
                endsAt: p.endsAt,
                durationHours: p.durationHours,
                isActive: p.isActive,
                status: state.status,
                isOpenForVoting: state.isOpenForVoting,
                isEnded: state.isEnded,
                isUpcoming: state.isUpcoming,
                allowRevote: p.allowRevote,
                allowMultipleChoices: p.allowMultipleChoices ?? false,
                maxChoices: p.maxChoices || 1,
                resultVisibility: p.resultVisibility,
                resultDeclaredAt: state.resultDeclaredAt,
                isResultDeclared: state.isResultDeclared,
                resultStatus: state.resultStatus,
                resultMessage: state.resultMessage,
                hasVoted,
                myOptionId,
                myOptionIds,
                canViewResults: state.canViewResults,
                createdAt: p.createdAt,
            };
        });
        return {
            items,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        };
    }
    async findOne(tenant, id, user, isAdmin = false) {
        const poll = await this.pollModel
            .findOne({ _id: (0, exports.toObjectId)(id), tenantId: tenant._id })
            .populate('targetAreaId', 'name code');
        if (!poll) {
            throw new common_1.NotFoundException('Poll not found');
        }
        let userVote = null;
        if (user?.sub) {
            userVote = await this.voteModel.findOne({
                tenantId: tenant._id,
                pollId: poll._id,
                userId: new mongoose_2.Types.ObjectId(user.sub),
            });
        }
        const now = new Date();
        const hasVoted = Boolean(userVote);
        const state = getPollComputedState(poll, now, isAdmin, hasVoted);
        const totalVotes = poll.totalVotes || 0;
        let winnerOption = null;
        const options = poll.options.map((opt) => {
            if (state.canViewResults) {
                const percentage = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 1000) / 10 : 0;
                return {
                    optionId: opt.optionId,
                    text: opt.text,
                    votes: opt.votes,
                    percentage,
                };
            }
            return {
                optionId: opt.optionId,
                text: opt.text,
            };
        });
        if (state.canViewResults && totalVotes > 0) {
            const sorted = [...options].sort((a, b) => (b.votes || 0) - (a.votes || 0));
            winnerOption = sorted[0];
        }
        return {
            _id: poll._id,
            question: poll.question,
            description: poll.description,
            category: poll.category,
            options,
            winnerOption,
            totalVotes: state.canViewResults ? totalVotes : undefined,
            targetAudience: poll.targetAudience,
            targetArea: poll.targetAreaId,
            targetGender: poll.targetGender,
            targetMinAge: poll.targetMinAge,
            targetMaxAge: poll.targetMaxAge,
            startsAt: poll.startsAt,
            endsAt: poll.endsAt,
            durationHours: poll.durationHours,
            isActive: poll.isActive,
            status: state.status,
            isOpenForVoting: state.isOpenForVoting,
            isEnded: state.isEnded,
            isUpcoming: state.isUpcoming,
            allowRevote: poll.allowRevote,
            allowMultipleChoices: poll.allowMultipleChoices ?? false,
            maxChoices: poll.maxChoices || 1,
            resultVisibility: poll.resultVisibility,
            resultDeclaredAt: state.resultDeclaredAt,
            isResultDeclared: state.isResultDeclared,
            resultStatus: state.resultStatus,
            resultMessage: state.resultMessage,
            hasVoted,
            myOptionId: userVote?.optionId || (userVote?.optionIds?.[0] || null),
            myOptionIds: userVote?.optionIds?.length ? userVote.optionIds : (userVote?.optionId ? [userVote.optionId] : []),
            votedAt: userVote?.createdAt || null,
            canViewResults: state.canViewResults,
            createdAt: poll.createdAt,
            updatedAt: poll.updatedAt,
        };
    }
    async vote(tenant, pollId, userId, dto) {
        const poll = await this.pollModel.findOne({
            _id: (0, exports.toObjectId)(pollId),
            tenantId: tenant._id,
        });
        if (!poll) {
            throw new common_1.NotFoundException('Poll not found');
        }
        const now = new Date();
        if (poll.startsAt && poll.startsAt > now) {
            throw new common_1.BadRequestException(`Voting has not started yet. This opinion poll will open on ${poll.startsAt.toLocaleString('en-IN', {
                dateStyle: 'medium',
                timeStyle: 'short',
            })}.`);
        }
        if ((poll.endsAt && poll.endsAt <= now) || !poll.isActive) {
            throw new common_1.BadRequestException(`This opinion poll has ended and is now closed. Voting is no longer accepted.${poll.endsAt ? ` (Ended on: ${poll.endsAt.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })})` : ''}`);
        }
        const voteDto = typeof dto === 'string' ? { optionId: dto } : dto;
        let selectedOptionIds = [];
        if (voteDto.optionIds && Array.isArray(voteDto.optionIds) && voteDto.optionIds.length > 0) {
            selectedOptionIds = Array.from(new Set(voteDto.optionIds.map((id) => String(id).trim()).filter(Boolean)));
        }
        else if (voteDto.optionId) {
            selectedOptionIds = [String(voteDto.optionId).trim()];
        }
        if (selectedOptionIds.length === 0) {
            throw new common_1.BadRequestException('Please select at least one option to cast your vote.');
        }
        if (!poll.allowMultipleChoices && selectedOptionIds.length > 1) {
            throw new common_1.BadRequestException('This poll only allows choosing 1 single option. Please select only one option.');
        }
        const maxAllowed = poll.allowMultipleChoices
            ? (poll.maxChoices && poll.maxChoices > 0 ? poll.maxChoices : poll.options.length)
            : 1;
        if (selectedOptionIds.length > maxAllowed) {
            throw new common_1.BadRequestException(`This poll allows selecting at most ${maxAllowed} option(s). You selected ${selectedOptionIds.length}.`);
        }
        const validOptionMap = new Map();
        poll.options.forEach((o) => validOptionMap.set(o.optionId, o.text));
        for (const optId of selectedOptionIds) {
            if (!validOptionMap.has(optId)) {
                throw new common_1.BadRequestException(`Invalid option selected: "${optId}" does not exist in this poll.`);
            }
        }
        const existingVote = await this.voteModel.findOne({
            pollId: poll._id,
            userId: new mongoose_2.Types.ObjectId(userId),
        });
        if (existingVote) {
            if (!poll.allowRevote) {
                throw new common_1.BadRequestException('You have already voted in this poll. Multiple votes are not permitted.');
            }
            const prevOptionIds = (existingVote.optionIds && existingVote.optionIds.length > 0)
                ? existingVote.optionIds
                : (existingVote.optionId ? [existingVote.optionId] : []);
            const isIdentical = prevOptionIds.length === selectedOptionIds.length &&
                prevOptionIds.every((id) => selectedOptionIds.includes(id));
            const state = getPollComputedState(poll, now, false, true);
            if (isIdentical) {
                return {
                    message: state.isResultDeclared
                        ? 'You have already voted for this selection.'
                        : `You have already voted for this selection. ${state.resultMessage}`,
                    hasVoted: true,
                    optionId: selectedOptionIds[0],
                    optionIds: selectedOptionIds,
                    status: state.status,
                    isResultDeclared: state.isResultDeclared,
                    resultDeclaredAt: state.resultDeclaredAt,
                    resultStatus: state.resultStatus,
                    resultMessage: state.resultMessage,
                    totalVotes: state.canViewResults ? poll.totalVotes : undefined,
                };
            }
            for (const prevId of prevOptionIds) {
                await this.pollModel.updateOne({ _id: pollId, 'options.optionId': prevId }, { $inc: { 'options.$.votes': -1 } });
            }
            for (const newId of selectedOptionIds) {
                await this.pollModel.updateOne({ _id: pollId, 'options.optionId': newId }, { $inc: { 'options.$.votes': 1 } });
            }
            existingVote.optionId = selectedOptionIds[0];
            existingVote.optionIds = selectedOptionIds;
            await existingVote.save();
            return {
                message: state.isResultDeclared
                    ? 'Your vote has been updated successfully.'
                    : `Your vote has been updated successfully! ${state.resultMessage}`,
                hasVoted: true,
                optionId: selectedOptionIds[0],
                optionIds: selectedOptionIds,
                status: state.status,
                isResultDeclared: state.isResultDeclared,
                resultDeclaredAt: state.resultDeclaredAt,
                resultStatus: state.resultStatus,
                resultMessage: state.resultMessage,
                totalVotes: state.canViewResults ? poll.totalVotes : undefined,
            };
        }
        const user = await this.userModel.findOne({ _id: (0, exports.toObjectId)(userId), tenantId: tenant._id });
        if (!user) {
            throw new common_1.NotFoundException('User record not found');
        }
        if (poll.targetAudience === types_1.PollTargetAudience.SPECIFIC_AREA && poll.targetAreaId) {
            if (!user.areaId || user.areaId.toString() !== poll.targetAreaId.toString()) {
                throw new common_1.ForbiddenException('This poll is restricted to residents of the targeted constituency/area');
            }
        }
        if (poll.targetAudience === types_1.PollTargetAudience.MEMBERS_ONLY) {
            const isMemberCategory = user.category === 'member';
            const approvedMembership = await this.membershipModel.findOne({
                tenantId: tenant._id,
                userId: user._id,
                status: types_1.MembershipStatus.APPROVED,
            });
            if (!isMemberCategory && !approvedMembership) {
                throw new common_1.ForbiddenException('This poll is restricted to verified Party Members only');
            }
        }
        if (poll.targetAudience === types_1.PollTargetAudience.VOLUNTEERS_ONLY) {
            const isVolunteerCategory = user.category === 'volunteer';
            const activeVolunteer = await this.volunteerModel.findOne({
                tenantId: tenant._id,
                userId: user._id,
                status: types_1.VolunteerStatus.ACTIVE,
            });
            if (!isVolunteerCategory && !activeVolunteer) {
                throw new common_1.ForbiddenException('This poll is restricted to active registered Volunteers only');
            }
        }
        if (poll.targetAudience === types_1.PollTargetAudience.GENDER && poll.targetGender) {
            const targetGender = poll.targetGender.trim().toLowerCase();
            const userGender = (user.gender || '').trim().toLowerCase();
            if (!userGender || userGender !== targetGender) {
                throw new common_1.ForbiddenException(`This poll is restricted to ${poll.targetGender} participants only`);
            }
        }
        if (poll.targetAudience === types_1.PollTargetAudience.AGE_GROUP) {
            if (!user.dob) {
                throw new common_1.BadRequestException('Please complete your Date of Birth in your profile to participate in age-targeted polls');
            }
            const diffMs = Date.now() - new Date(user.dob).getTime();
            const userAge = Math.floor(diffMs / (365.25 * 24 * 60 * 60 * 1000));
            if (poll.targetMinAge !== undefined && userAge < poll.targetMinAge) {
                throw new common_1.ForbiddenException(`This poll requires a minimum age of ${poll.targetMinAge} years (your age: ${userAge})`);
            }
            if (poll.targetMaxAge !== undefined && userAge > poll.targetMaxAge) {
                throw new common_1.ForbiddenException(`This poll requires a maximum age of ${poll.targetMaxAge} years (your age: ${userAge})`);
            }
        }
        let snapshotAge;
        if (user.dob) {
            const diffMs = Date.now() - new Date(user.dob).getTime();
            snapshotAge = Math.floor(diffMs / (365.25 * 24 * 60 * 60 * 1000));
        }
        await this.voteModel.create({
            tenantId: tenant._id,
            pollId: poll._id,
            userId: user._id,
            optionId: selectedOptionIds[0],
            optionIds: selectedOptionIds,
            boothNumber: String(user.customFields?.voterBoothNumber || '').trim() || undefined,
            areaId: user.areaId || undefined,
            gender: user.gender || undefined,
            age: snapshotAge,
        });
        for (const optId of selectedOptionIds) {
            await this.pollModel.updateOne({ _id: pollId, 'options.optionId': optId }, { $inc: { 'options.$.votes': 1 } });
        }
        await this.pollModel.updateOne({ _id: pollId }, { $inc: { totalVotes: 1 } });
        const updatedPoll = await this.pollModel.findById(pollId);
        const state = getPollComputedState(updatedPoll || poll, now, false, true);
        this.pushToAdmins(tenant._id, {
            title: '🗳️ New Vote Recorded',
            body: `Someone voted on poll: "${poll.question.substring(0, 60)}${poll.question.length > 60 ? '...' : ''}"`,
            data: { type: 'poll_vote', pollId: pollId.toString() },
        });
        return {
            message: state.isResultDeclared
                ? 'Your vote has been recorded successfully.'
                : `Your vote has been recorded successfully! ${state.resultMessage}`,
            hasVoted: true,
            optionId: selectedOptionIds[0],
            optionIds: selectedOptionIds,
            status: state.status,
            isResultDeclared: state.isResultDeclared,
            resultDeclaredAt: state.resultDeclaredAt,
            resultStatus: state.resultStatus,
            resultMessage: state.resultMessage,
            totalVotes: state.canViewResults ? (updatedPoll?.totalVotes || poll.totalVotes + 1) : undefined,
        };
    }
    async getUserVote(tenant, pollId, userId) {
        const vote = await this.voteModel.findOne({
            tenantId: tenant._id,
            pollId: new mongoose_2.Types.ObjectId(pollId),
            userId: new mongoose_2.Types.ObjectId(userId),
        });
        if (!vote) {
            return { hasVoted: false, optionId: null, optionIds: [] };
        }
        const optionIds = vote.optionIds?.length ? vote.optionIds : (vote.optionId ? [vote.optionId] : []);
        return {
            hasVoted: true,
            optionId: vote.optionId || optionIds[0] || null,
            optionIds,
            votedAt: vote.createdAt,
        };
    }
    async getAnalytics(tenant, pollId) {
        const poll = await this.pollModel
            .findOne({ _id: (0, exports.toObjectId)(pollId), tenantId: tenant._id })
            .populate('targetAreaId', 'name code');
        if (!poll) {
            throw new common_1.NotFoundException('Poll not found');
        }
        const totalVotes = poll.totalVotes || 0;
        const totalUsers = await this.userModel.countDocuments({
            tenantId: tenant._id,
            isActive: true,
        });
        const participationRate = totalUsers > 0 ? Math.round((totalVotes / totalUsers) * 1000) / 10 : 0;
        const optionsBreakdown = poll.options.map((opt) => ({
            optionId: opt.optionId,
            text: opt.text,
            votes: opt.votes,
            percentage: totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 1000) / 10 : 0,
        }));
        const boothBreakdown = await this.voteModel.aggregate([
            { $match: { tenantId: tenant._id, pollId: poll._id, boothNumber: { $type: 'string', $ne: '' } } },
            { $project: { boothNumber: 1, choices: { $cond: [
                            { $gt: [{ $size: { $ifNull: ['$optionIds', []] } }, 0] }, '$optionIds', ['$optionId'],
                        ] } } },
            { $group: { _id: '$boothNumber', responses: { $sum: 1 },
                    ...Object.fromEntries(poll.options.map((option, index) => ['option' + index,
                        { $sum: { $cond: [{ $in: [{ $literal: option.optionId }, '$choices'] }, 1, 0] } }])) } },
            { $match: { responses: { $gte: 5 } } },
            { $sort: { _id: 1 } },
        ]);
        const areaAgg = await this.voteModel.aggregate([
            { $match: { tenantId: tenant._id, pollId: poll._id, areaId: { $ne: null } } },
            { $group: { _id: '$areaId', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 10 },
        ]);
        const areaIds = areaAgg.map((a) => a._id);
        const areas = await this.areaModel
            .find({ _id: { $in: areaIds } })
            .select('name code')
            .lean();
        const areaMap = new Map();
        areas.forEach((a) => areaMap.set(a._id.toString(), a.name));
        const areaBreakdown = areaAgg.map((a) => ({
            areaId: a._id,
            areaName: areaMap.get(a._id.toString()) || 'Unknown Area',
            votes: a.count,
            percentage: totalVotes > 0 ? Math.round((a.count / totalVotes) * 1000) / 10 : 0,
        }));
        const genderAgg = await this.voteModel.aggregate([
            { $match: { tenantId: tenant._id, pollId: poll._id } },
            {
                $group: {
                    _id: {
                        $cond: [
                            { $or: [{ $eq: ['$gender', null] }, { $eq: ['$gender', ''] }] },
                            'Unspecified',
                            { $toLower: '$gender' },
                        ],
                    },
                    count: { $sum: 1 },
                },
            },
            { $sort: { count: -1 } },
        ]);
        const genderBreakdown = genderAgg.map((g) => ({
            gender: g._id.charAt(0).toUpperCase() + g._id.slice(1),
            votes: g.count,
            percentage: totalVotes > 0 ? Math.round((g.count / totalVotes) * 1000) / 10 : 0,
        }));
        const ageAgg = await this.voteModel.aggregate([
            { $match: { tenantId: tenant._id, pollId: poll._id, age: { $ne: null } } },
            {
                $bucket: {
                    groupBy: '$age',
                    boundaries: [18, 26, 36, 51, 100],
                    default: 'Under 18 / Other',
                    output: { count: { $sum: 1 } },
                },
            },
        ]);
        const ageLabelMap = {
            18: '18-25 years',
            26: '26-35 years',
            36: '36-50 years',
            51: '51+ years',
        };
        const ageGroupBreakdown = ageAgg.map((bucket) => ({
            group: ageLabelMap[bucket._id] || String(bucket._id),
            votes: bucket.count,
            percentage: totalVotes > 0 ? Math.round((bucket.count / totalVotes) * 1000) / 10 : 0,
        }));
        const timelineAgg = await this.voteModel.aggregate([
            { $match: { tenantId: tenant._id, pollId: poll._id } },
            {
                $group: {
                    _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
                    votes: { $sum: 1 },
                },
            },
            { $sort: { _id: 1 } },
        ]);
        const timeline = timelineAgg.map((t) => ({
            date: t._id,
            votes: t.votes,
        }));
        return {
            poll: {
                _id: poll._id,
                question: poll.question,
                category: poll.category,
                targetAudience: poll.targetAudience,
                targetArea: poll.targetAreaId,
                startsAt: poll.startsAt,
                endsAt: poll.endsAt,
                isActive: poll.isActive,
            },
            summary: {
                totalVotes,
                totalEligibleUsers: totalUsers,
                participationRate,
            },
            boothBreakdown: boothBreakdown.map(row => ({
                booth: row._id, responses: row.responses,
                counts: poll.options.map((_, index) => row['option' + index]),
            })),
            options: optionsBreakdown,
            areaBreakdown,
            genderBreakdown,
            ageGroupBreakdown,
            timeline,
        };
    }
    async exportPollCsv(tenant, pollId, res, format = 'csv', adminUser, ipAddress, userAgent) {
        const poll = await this.pollModel.findOne({ _id: (0, exports.toObjectId)(pollId), tenantId: tenant._id });
        if (!poll) {
            throw new common_1.NotFoundException('Poll not found');
        }
        const votes = await this.voteModel
            .find({ tenantId: tenant._id, pollId: poll._id })
            .populate('userId', 'name mobile gender dob')
            .populate('areaId', 'name code')
            .sort({ createdAt: -1 })
            .lean();
        const optionMap = new Map();
        poll.options.forEach((o) => optionMap.set(o.optionId, o.text));
        const escapeCsv = (val) => {
            if (val === null || val === undefined)
                return '""';
            const str = String(val).replace(/"/g, '""');
            return `"${str}"`;
        };
        const maskMobile = (mobile) => {
            if (!mobile || mobile.length < 5)
                return 'N/A';
            return mobile.slice(0, 2) + '****' + mobile.slice(-4);
        };
        const lines = [];
        lines.push(escapeCsv('--- OPINION POLL SUMMARY (SRS SEC 19) ---'));
        lines.push(`${escapeCsv('Question')},${escapeCsv(poll.question)}`);
        lines.push(`${escapeCsv('Category')},${escapeCsv(poll.category || 'General')}`);
        lines.push(`${escapeCsv('Total Votes')},${escapeCsv(poll.totalVotes)}`);
        lines.push(`${escapeCsv('Target Audience')},${escapeCsv(poll.targetAudience)}`);
        lines.push(`${escapeCsv('Start Date')},${escapeCsv(poll.startsAt ? poll.startsAt.toISOString() : 'N/A')}`);
        lines.push(`${escapeCsv('End Date')},${escapeCsv(poll.endsAt ? poll.endsAt.toISOString() : 'No Expiry')}`);
        lines.push('');
        lines.push(escapeCsv('--- OPTION BREAKDOWN ---'));
        lines.push('Option Text,Vote Count,Percentage');
        poll.options.forEach((opt) => {
            const pct = poll.totalVotes > 0 ? ((opt.votes / poll.totalVotes) * 100).toFixed(1) + '%' : '0.0%';
            lines.push(`${escapeCsv(opt.text)},${escapeCsv(opt.votes)},${escapeCsv(pct)}`);
        });
        lines.push('');
        lines.push(escapeCsv('--- DETAILED VOTER AUDIT TRAIL ---'));
        lines.push('Vote Timestamp,Voter Name,Masked Mobile,Gender,Age,Area / Constituency,Selected Option');
        votes.forEach((v) => {
            const user = v.userId || {};
            const area = v.areaId || {};
            const vOptionIds = v.optionIds?.length ? v.optionIds : (v.optionId ? [v.optionId] : []);
            const optionText = vOptionIds.map((id) => optionMap.get(id) || id).join('; ');
            const votedAt = v.createdAt ? new Date(v.createdAt).toISOString() : 'N/A';
            lines.push([
                escapeCsv(votedAt),
                escapeCsv(user.name || 'Citizen Voter'),
                escapeCsv(maskMobile(user.mobile)),
                escapeCsv(v.gender || user.gender || 'Unspecified'),
                escapeCsv(v.age !== undefined ? v.age : 'N/A'),
                escapeCsv(area.name || 'General'),
                escapeCsv(optionText),
            ].join(','));
        });
        const isExcel = (format || '').toLowerCase() === 'excel' || (format || '').toLowerCase() === 'xlsx';
        const bom = '\uFEFF';
        const csvContent = bom + lines.join('\r\n');
        const filename = `poll_${poll._id}_results.csv`;
        const contentType = isExcel
            ? 'application/vnd.ms-excel; charset=utf-8'
            : 'text/csv; charset=utf-8';
        res.setHeader('Content-Type', contentType);
        res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
        res.setHeader('Access-Control-Expose-Headers', 'Content-Disposition');
        if (this.auditLogsService && adminUser) {
            await this.auditLogsService
                .log({
                tenantId: tenant._id,
                tenantName: tenant.name,
                action: 'DATA_EXPORT_POLLS',
                performedBy: {
                    id: adminUser.sub || adminUser.id || 'admin',
                    email: adminUser.email || 'admin@platform.local',
                    name: adminUser.name || 'Admin',
                    role: adminUser.role || 'admin',
                },
                details: {
                    format: isExcel ? 'excel' : 'csv',
                    pollId: poll._id.toString(),
                    pollQuestion: poll.question,
                    recordCount: votes.length,
                    filename,
                },
                ipAddress,
                userAgent,
            })
                .catch(() => { });
        }
        return res.status(200).send(csvContent);
    }
    async update(tenant, id, dto) {
        const poll = await this.pollModel.findOne({ _id: (0, exports.toObjectId)(id), tenantId: tenant._id });
        if (!poll) {
            throw new common_1.NotFoundException('Poll not found');
        }
        if (dto.question !== undefined)
            poll.question = dto.question.trim();
        if (dto.description !== undefined)
            poll.description = dto.description;
        if (dto.category !== undefined)
            poll.category = dto.category;
        if (dto.isActive !== undefined)
            poll.isActive = dto.isActive;
        if (dto.allowRevote !== undefined)
            poll.allowRevote = dto.allowRevote;
        if (dto.allowMultipleChoices !== undefined)
            poll.allowMultipleChoices = dto.allowMultipleChoices;
        if (dto.maxChoices !== undefined) {
            poll.maxChoices = poll.allowMultipleChoices ? Math.max(1, dto.maxChoices) : 1;
        }
        else if (dto.allowMultipleChoices === false) {
            poll.maxChoices = 1;
        }
        if (dto.targetAudience !== undefined)
            poll.targetAudience = dto.targetAudience;
        if (dto.resultVisibility !== undefined)
            poll.resultVisibility = dto.resultVisibility;
        if (dto.targetGender !== undefined)
            poll.targetGender = dto.targetGender;
        if (dto.targetMinAge !== undefined)
            poll.targetMinAge = dto.targetMinAge;
        if (dto.targetMaxAge !== undefined)
            poll.targetMaxAge = dto.targetMaxAge;
        if (dto.targetAreaId !== undefined) {
            poll.targetAreaId = dto.targetAreaId ? new mongoose_2.Types.ObjectId(dto.targetAreaId) : undefined;
        }
        if (dto.startsAt !== undefined) {
            poll.startsAt = dto.startsAt ? new Date(dto.startsAt) : undefined;
        }
        if (dto.endsAt !== undefined) {
            poll.endsAt = dto.endsAt ? new Date(dto.endsAt) : undefined;
        }
        else if (dto.durationHours) {
            const baseStart = poll.startsAt || new Date();
            poll.endsAt = new Date(baseStart.getTime() + dto.durationHours * 3600 * 1000);
            poll.durationHours = dto.durationHours;
        }
        else if (dto.durationDays) {
            const baseStart = poll.startsAt || new Date();
            poll.endsAt = new Date(baseStart.getTime() + dto.durationDays * 86400 * 1000);
            poll.durationHours = dto.durationDays * 24;
        }
        if (poll.endsAt && poll.startsAt && poll.endsAt <= poll.startsAt) {
            throw new common_1.BadRequestException('End date must be after start date');
        }
        if (poll.endsAt && poll.startsAt) {
            poll.durationHours = Math.round(((poll.endsAt.getTime() - poll.startsAt.getTime()) / (3600 * 1000)) * 10) / 10;
        }
        if (dto.resultDeclaredAt !== undefined) {
            poll.resultDeclaredAt = dto.resultDeclaredAt ? new Date(dto.resultDeclaredAt) : undefined;
        }
        if (dto.options && dto.options.length >= 2) {
            if (poll.totalVotes > 0) {
                throw new common_1.BadRequestException('Cannot replace options after votes have already been recorded');
            }
            poll.options = dto.options.map((text) => ({
                optionId: (0, uuid_1.v4)(),
                text: text.trim(),
                votes: 0,
            }));
        }
        await poll.save();
        const state = getPollComputedState(poll, new Date(), true);
        return {
            ...poll.toObject(),
            status: state.status,
            isOpenForVoting: state.isOpenForVoting,
            isEnded: state.isEnded,
            isUpcoming: state.isUpcoming,
            isResultDeclared: state.isResultDeclared,
            resultStatus: state.resultStatus,
            resultMessage: state.resultMessage,
        };
    }
    async declareResult(tenant, pollId) {
        const poll = await this.pollModel.findOne({ _id: (0, exports.toObjectId)(pollId), tenantId: tenant._id });
        if (!poll) {
            throw new common_1.NotFoundException('Poll not found');
        }
        poll.resultDeclaredAt = new Date();
        poll.resultVisibility = types_1.PollResultVisibility.ALWAYS_PUBLIC;
        await poll.save();
        const state = getPollComputedState(poll, new Date(), true);
        this.pushToVoters(tenant._id, poll._id, {
            title: '🏆 Poll Results Declared!',
            body: `Results are live for: "${poll.question.substring(0, 70)}${poll.question.length > 70 ? '...' : ''}"`,
            data: { type: 'poll_result', pollId: poll._id.toString() },
        });
        return {
            message: `Poll results for "${poll.question}" have been declared successfully.`,
            pollId: poll._id,
            isResultDeclared: true,
            resultDeclaredAt: poll.resultDeclaredAt,
            resultVisibility: poll.resultVisibility,
            resultStatus: state.resultStatus,
            totalVotes: poll.totalVotes,
            options: poll.options,
        };
    }
    async closePoll(tenant, pollId) {
        const poll = await this.pollModel.findOne({ _id: (0, exports.toObjectId)(pollId), tenantId: tenant._id });
        if (!poll) {
            throw new common_1.NotFoundException('Poll not found');
        }
        poll.isActive = false;
        poll.endsAt = new Date();
        await poll.save();
        const state = getPollComputedState(poll, new Date(), true);
        return {
            message: `Poll "${poll.question}" has been closed successfully. Further votes will be rejected.`,
            pollId: poll._id,
            status: state.status,
            isActive: poll.isActive,
            endsAt: poll.endsAt,
            isResultDeclared: state.isResultDeclared,
            resultDeclaredAt: state.resultDeclaredAt,
        };
    }
    async remove(tenant, id) {
        const poll = await this.pollModel.findOne({ _id: (0, exports.toObjectId)(id), tenantId: tenant._id });
        if (!poll) {
            throw new common_1.NotFoundException('Poll not found');
        }
        await Promise.all([
            this.pollModel.deleteOne({ _id: poll._id }),
            this.voteModel.deleteMany({ pollId: poll._id }),
        ]);
        return { message: `Poll #${id} and all associated votes have been successfully deleted.` };
    }
};
exports.PollsService = PollsService;
exports.PollsService = PollsService = PollsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(poll_schema_1.Poll.name)),
    __param(1, (0, mongoose_1.InjectModel)(poll_schema_1.PollVote.name)),
    __param(2, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __param(3, (0, mongoose_1.InjectModel)(area_schema_1.Area.name)),
    __param(4, (0, mongoose_1.InjectModel)(membership_schema_1.Membership.name)),
    __param(5, (0, mongoose_1.InjectModel)(volunteer_schema_1.Volunteer.name)),
    __param(6, (0, mongoose_1.InjectModel)(admin_user_schema_1.AdminUser.name)),
    __param(7, (0, common_1.Optional)()),
    __param(8, (0, common_1.Optional)()),
    __param(9, (0, common_1.Optional)()),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        audit_logs_service_1.AuditLogsService,
        firebase_service_1.FirebaseService,
        notifications_service_1.NotificationsService])
], PollsService);
//# sourceMappingURL=polls.service.js.map
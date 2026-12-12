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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComplaintsGateway = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
let ComplaintsGateway = class ComplaintsGateway {
    constructor(jwtService) {
        this.jwtService = jwtService;
    }
    async handleConnection(client) {
        const rawToken = client.handshake.auth?.token || client.handshake.query?.token;
        const token = Array.isArray(rawToken) ? rawToken[0] : rawToken;
        if (typeof token !== 'string' || !token.trim()) {
            client.disconnect(true);
            return;
        }
        try {
            const payload = await this.jwtService.verifyAsync(token.replace(/^Bearer\s+/i, ''));
            const tenantId = payload?.tenantId?.toString();
            const role = String(payload?.role || '').toLowerCase();
            if (!tenantId || role === 'citizen') {
                client.disconnect(true);
                return;
            }
            client.data.tenantId = tenantId;
            client.join(`tenant:${tenantId}`);
        }
        catch {
            client.disconnect(true);
        }
    }
    handleDisconnect(_client) { }
    emitComplaintCreated(tenantId, complaint) {
        this.server?.to(`tenant:${tenantId}`).emit('complaint.created', complaint);
    }
};
exports.ComplaintsGateway = ComplaintsGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], ComplaintsGateway.prototype, "server", void 0);
exports.ComplaintsGateway = ComplaintsGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({ namespace: '/complaints', cors: { origin: true, credentials: true } }),
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService])
], ComplaintsGateway);
//# sourceMappingURL=complaints.gateway.js.map
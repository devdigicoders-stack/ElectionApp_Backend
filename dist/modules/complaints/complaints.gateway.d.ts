import { JwtService } from '@nestjs/jwt';
import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Socket } from 'socket.io';
export declare class ComplaintsGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private readonly jwtService;
    private server;
    constructor(jwtService: JwtService);
    handleConnection(client: Socket): Promise<void>;
    handleDisconnect(_client: Socket): void;
    emitComplaintCreated(tenantId: string, complaint: Record<string, unknown>): void;
}

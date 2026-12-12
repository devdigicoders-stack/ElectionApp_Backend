import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({ namespace: '/complaints', cors: { origin: true, credentials: true } })
@Injectable()
export class ComplaintsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  private server: Server;

  constructor(private readonly jwtService: JwtService) {}

  async handleConnection(client: Socket) {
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
    } catch {
      client.disconnect(true);
    }
  }

  handleDisconnect(_client: Socket) {}

  emitComplaintCreated(tenantId: string, complaint: Record<string, unknown>) {
    this.server?.to(`tenant:${tenantId}`).emit('complaint.created', complaint);
  }
}

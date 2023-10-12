import { OnEvent } from '@nestjs/event-emitter';
import {
  MessageBody,
  OnGatewayConnection,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  WsResponse,
} from '@nestjs/websockets';
import { from, map, Observable } from 'rxjs';
import { Server, Socket } from 'socket.io';
import { LocationUpdateEvent } from './events/location-update.event';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class DeviceGateway implements OnGatewayConnection {
  @WebSocketServer()
  server: Server;

  wsClients: Socket[] = [];

  handleConnection(client: Socket) {
    this.wsClients.push(client);
  }

  /**
   * Event handler for internal event to forward info to websocket clients if connected
   * @param {LocationUpdateEvent} event
   */
  @OnEvent('device.location.update')
  handleDeviceLocationUpdate(event: LocationUpdateEvent) {
    console.log('Received location update: ', event);
    this.server.emit('locationUpdate', event);
  }

  @SubscribeMessage('message')
  handleMessage(client: any, payload: any): string {
    return 'Hello world!';
  }

  @SubscribeMessage('events')
  findAll(@MessageBody() data: any): Observable<WsResponse<number>> {
    return from([1, 2, 3]).pipe(
      map((item) => ({ event: 'events', data: item })),
    );
  }

  @SubscribeMessage('identity')
  async identity(@MessageBody() data: number): Promise<number> {
    return data;
  }
}

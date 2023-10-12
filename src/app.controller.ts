import { Controller, Get } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { AppService } from './app.service';
import { LocationUpdateEvent } from './device/events/location-update.event';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('locations')
  getLocationUpdates() {
    return 'Hello location updates';
  }

  /**
   * Event handler for internal event to forward info to websocket clients if connected
   * @param {LocationUpdateEvent} event
   */
  @OnEvent('device.location.update')
  handleDeviceLocationUpdate(event: LocationUpdateEvent) {
    console.log('Received location update: ', event);
  }
}

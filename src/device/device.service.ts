import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { DeviceUpdateMessageDto, Location } from '../types/device';
import { CreateDeviceDto } from './dto/create-device.dto';
import { UpdateDeviceDto } from './dto/update-device.dto';
import { LocationUpdateEvent } from './events/location-update.event';

class LocationUpdateDto {
  deviceId: string;
  location: Location | string;
  time: string;
}

export enum Status {
  NotConnected,
  ConnectedNoGps,
  ConnectedValidGps,
}

@Injectable()
export class DeviceService {
  constructor(private eventEmitter: EventEmitter2) {}

  /**
   * Handles response when a device publishes an update to the MQTT broker
   * @param payload
   */
  handleLocationUpdate(payload: DeviceUpdateMessageDto) {
    let { clientId, location, time, satellites } = payload;
    let status = Status.ConnectedValidGps;
    if (typeof location === 'string') {
      status = Status.ConnectedNoGps;
      location = { latitude: '', longitude: '' };
    }

    const locationUpdateEvent = new LocationUpdateEvent();
    locationUpdateEvent.location = location;
    locationUpdateEvent.clientId = clientId;
    locationUpdateEvent.status = status;
    locationUpdateEvent.time = time;
    locationUpdateEvent.satellites = satellites;
    this.eventEmitter.emit('device.location.update', locationUpdateEvent);

    // Also need to save data to DB
  }

  create(createDeviceDto: CreateDeviceDto) {
    return 'This action adds a new device';
  }

  findAll() {
    return `This action returns all device`;
  }

  findOne(id: number) {
    return `This action returns a #${id} device`;
  }

  update(id: number, updateDeviceDto: UpdateDeviceDto) {
    return `This action updates a #${id} device`;
  }

  remove(id: number) {
    return `This action removes a #${id} device`;
  }
}

import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { DEVICE_MQTT_SERVICE } from './device.constants';
import { DeviceService } from './device.service';
import { DeviceController } from './device.controller';
import { DeviceGateway } from './device.gateway';

@Module({
  imports: [
    ClientsModule.register([
      { name: DEVICE_MQTT_SERVICE, transport: Transport.MQTT },
    ]),
  ],
  controllers: [DeviceController],
  providers: [DeviceService, DeviceGateway],
})
export class DeviceModule {}

import { Module } from '@nestjs/common';
import { DeviceService } from './device.service';
import { DeviceController } from './device.controller';
import { DeviceGateway } from './device.gateway';

@Module({
  controllers: [DeviceController],
  providers: [DeviceService, DeviceGateway],
})
export class DeviceModule {}

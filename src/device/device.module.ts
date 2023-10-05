import { Module } from '@nestjs/common';
import { StatusController } from './status/status.controller';
import { StatusModule } from './status/status.module';
import { LocationModule } from './location/location.module';

@Module({
  controllers: [StatusController],
  imports: [StatusModule, LocationModule],
})
export class DeviceModule {}

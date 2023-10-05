import { Module } from '@nestjs/common';
import { LocationService } from './location.service';
import { LocationGateway } from './location.gateway';
import { LocationController } from './location.controller';

@Module({
  providers: [LocationGateway, LocationService],
  controllers: [LocationController],
})
export class LocationModule {}

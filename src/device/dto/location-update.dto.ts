import { Location } from '../../types/device';

export class LocationUpdateDto {
  deviceId: string;
  location: Location | string;
  time: string;
}

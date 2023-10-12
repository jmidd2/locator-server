import { Location } from '../../types/device';
import { Status } from '../device.service';

export class LocationUpdateEvent {
  deviceId: string;
  location: Location;
  time: string;
  status: Status;
}

import { Location } from '../../types/device';
import { Status } from '../device.service';

export class LocationUpdateEvent {
  clientId: string;
  location: Location;
  time: string;
  satellites: string;
  status: Status;
}

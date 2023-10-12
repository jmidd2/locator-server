export type Location = {
  latitude: string;
  longitude: string;
};

export type DeviceUpdateMessageDto = {
  clientId: string;
  location: Location | string;
  time: string;
  satellites: string;
};

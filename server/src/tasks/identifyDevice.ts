import { deviceIdentity } from '#stores/deviceIdentity.ts';

export const identifyDevice = (deviceId: string, email: string) => {
  deviceIdentity[deviceId] = email;
};

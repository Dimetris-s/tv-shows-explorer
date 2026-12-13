const TAG_LENGTH = 4;

export const formatDeviceTag = (deviceId: string) => `#${deviceId.slice(0, TAG_LENGTH)}`;

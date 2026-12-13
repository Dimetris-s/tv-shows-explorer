import type { User } from './user.ts';

export type AppEnv = {
  Variables: {
    user: User | null;
    deviceId: string;
  };
};

export type UserEnv = {
  Variables: {
    user: User;
  };
};

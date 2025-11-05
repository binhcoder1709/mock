import { UserRole } from '../enums/user.enum';

export type ContextUser = {
  id: string;
  email: string;
  profile: UserRole;
};

export type ParserAgent = {
  browser: string;
  browserVersion: string;
  os: string;
  osVersion: string;
  deviceType: string;
  deviceModel: string;
  ua: string;
  ip: string;
};

import { SetMetadata } from '@nestjs/common';
import { OwnershipKey } from '../constrants';

export const OWNERSHIP_KEY = 'ownerships';
export const Ownerships = (...ownerships: OwnershipKey[]) =>
  SetMetadata(OWNERSHIP_KEY, ownerships);

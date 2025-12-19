import { SetMetadata } from '@nestjs/common';

export const REQUIRED_MODULES_KEY = 'feature-gate:modules';

export const RequireModules = (...moduleKeys: string[]) =>
  SetMetadata(REQUIRED_MODULES_KEY, moduleKeys);

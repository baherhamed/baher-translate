import { makeEnvironmentProviders, EnvironmentProviders } from '@angular/core';
import { BAHER_TRANSLATE_CONFIG, BaherTranslateConfig } from '..';


export function provideBaherTranslate(config: BaherTranslateConfig): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: BAHER_TRANSLATE_CONFIG,
      useValue: config
    }
  ]);
}
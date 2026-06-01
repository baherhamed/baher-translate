import { Pipe, PipeTransform, inject } from '@angular/core';
import { BaherTranslateService } from '../services';

@Pipe({
  name: 'baherTranslate',
  standalone: true,
  pure: false
})
export class BaherTranslatePipe implements PipeTransform {
  private translateService = inject(BaherTranslateService);

  transform(key: string): string {
    if (!key) {
      return '';
    }
    return this.translateService.instant(key);
  }
}
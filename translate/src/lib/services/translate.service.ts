import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { BAHER_TRANSLATE_CONFIG, TranslationDictionary } from '..';

@Injectable({
  providedIn: 'root'
})
export class BaherTranslateService {
  private config = inject(BAHER_TRANSLATE_CONFIG);
  private http = inject(HttpClient);

  public currentLang = signal<string>('');
  public translations = signal<TranslationDictionary>({});

  constructor() {
    this.initLanguage();
  }

  private initLanguage(): void {
    this.setLanguage(this.config.defaultLanguage);
  }

  public setLanguage(lang: string): void {
    const supported = this.config.supportedLanguages;

    if (supported && !supported.includes(lang)) {
      console.warn(`[Baher Translate] Language '${lang}' is not supported. Falling back to '${this.config.defaultLanguage}'.`);
      lang = this.config.defaultLanguage;
    }

    this.currentLang.set(lang);
    this.loadTranslations(lang);
  }

  private loadTranslations(lang: string): void {
    const basePath = this.config.loaderPath || 'public/i18n/';
    const url = `${basePath}${lang}.json`;


    this.http.get<TranslationDictionary>(url).pipe(
      tap((data) => this.translations.set(data)),
      catchError(() => of({}))
    ).subscribe();
  }

  public instant(key: string): string {
    const currentDictionary = this.translations();
    const value = key.split('.').reduce((acc: string | TranslationDictionary | null | undefined, currentPart: string) => {
      if (acc && typeof acc === 'object') {
        return (acc as TranslationDictionary)[currentPart];
      }
      return null;

    }, currentDictionary);

    if (typeof value === 'string') {
      return value;
    }

    return key;
  }
}
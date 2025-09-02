import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface AppSettings {
  theme: 'light' | 'dark';
  language: 'en' | 'uk' | 'es' | 'fr';
  currency: 'USD' | 'EUR' | 'UAH';
}

@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  private readonly STORAGE_KEY = 'stocks-pwa-settings';
  
  private defaultSettings: AppSettings = {
    theme: 'light',
    language: 'en',
    currency: 'USD'
  };

  private settingsSubject = new BehaviorSubject<AppSettings>(this.defaultSettings);
  public settings$ = this.settingsSubject.asObservable();

  constructor() {
    this.loadSettings();
  }

  private loadSettings(): void {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        const settings = { ...this.defaultSettings, ...JSON.parse(saved) };
        this.settingsSubject.next(settings);
        this.applyTheme(settings.theme);
      }
    } catch (error) {
      console.error('Error loading settings:', error);
      this.settingsSubject.next(this.defaultSettings);
    }
  }

  private saveSettings(settings: AppSettings): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(settings));
      this.settingsSubject.next(settings);
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  }

  updateSettings(newSettings: Partial<AppSettings>): void {
    const currentSettings = this.settingsSubject.value;
    const updatedSettings = { ...currentSettings, ...newSettings };
    this.saveSettings(updatedSettings);
    
    if (newSettings.theme) {
      this.applyTheme(newSettings.theme);
    }
  }

  private applyTheme(theme: 'light' | 'dark'): void {
    const body = document.body;
    body.classList.remove('light-theme', 'dark-theme');
    body.classList.add(`${theme}-theme`);
  }

  getSettings(): AppSettings {
    return this.settingsSubject.value;
  }

  getCurrencySymbol(currency: string): string {
    const symbols: Record<string, string> = {
      'USD': '$',
      'EUR': '€',
      'UAH': '₴'
    };
    return symbols[currency] || '$';
  }

  getLanguageLabel(language: string): string {
    const labels: Record<string, string> = {
      'en': 'English',
      'uk': 'Українська',
      'es': 'Español',
      'fr': 'Français'
    };
    return labels[language] || 'English';
  }

  resetToDefaults(): void {
    this.saveSettings(this.defaultSettings);
    this.applyTheme(this.defaultSettings.theme);
  }
}


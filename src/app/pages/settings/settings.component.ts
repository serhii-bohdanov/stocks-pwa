import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SettingsService, AppSettings } from '../../services/settings.service';
import { NavigationService } from '../../services/navigation.service';
import { HamburgerMenuComponent } from '../../components/hamburger-menu/hamburger-menu.component';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, HamburgerMenuComponent],
  template: `
    <div class="container">
      <!-- Header -->
      <header class="header">
        <button class="back-button" (click)="goHome()">← Back</button>
        <h1>Settings</h1>
        <button class="menu-button" (click)="toggleMenu()">
          <div class="menu-icon">
            <div class="menu-line"></div>
            <div class="menu-line"></div>
            <div class="menu-line"></div>
          </div>
        </button>
      </header>

      <!-- Settings Content -->
      <div class="settings-content">
        <div class="settings-section">
          <h3>Appearance</h3>
          
          <div class="setting-item">
            <div class="setting-label">
              <span class="setting-icon">🌓</span>
              <span>Theme</span>
            </div>
            <div class="setting-options">
              <button 
                class="option-button"
                [class.active]="settings.theme === 'light'"
                (click)="updateTheme('light')"
              >
                ☀️ Light
              </button>
              <button 
                class="option-button"
                [class.active]="settings.theme === 'dark'"
                (click)="updateTheme('dark')"
              >
                🌙 Dark
              </button>
            </div>
          </div>
        </div>

        <div class="settings-section">
          <h3>Localization</h3>
          
          <div class="setting-item">
            <div class="setting-label">
              <span class="setting-icon">🌍</span>
              <span>Language</span>
            </div>
            <div class="setting-dropdown">
              <select 
                class="dropdown-select"
                [value]="settings.language"
                (change)="updateLanguage($event)"
              >
                <option value="en">🇺🇸 English</option>
                <option value="uk">🇺🇦 Українська</option>
                <option value="es">🇪🇸 Español</option>
                <option value="fr">🇫🇷 Français</option>
              </select>
            </div>
          </div>

          <div class="setting-item">
            <div class="setting-label">
              <span class="setting-icon">💰</span>
              <span>Currency</span>
            </div>
            <div class="setting-options">
              <button 
                class="option-button"
                [class.active]="settings.currency === 'USD'"
                (click)="updateCurrency('USD')"
              >
                $ USD
              </button>
              <button 
                class="option-button"
                [class.active]="settings.currency === 'EUR'"
                (click)="updateCurrency('EUR')"
              >
                € EUR
              </button>
              <button 
                class="option-button"
                [class.active]="settings.currency === 'UAH'"
                (click)="updateCurrency('UAH')"
              >
                ₴ UAH
              </button>
            </div>
          </div>
        </div>

        <div class="settings-section">
          <h3>Data & Privacy</h3>
          
          <div class="setting-item">
            <div class="setting-label">
              <span class="setting-icon">🗑️</span>
              <span>Clear All Data</span>
            </div>
            <button class="danger-button" (click)="clearAllData()">
              Clear Data
            </button>
          </div>
        </div>

        <div class="settings-section">
          <h3>App</h3>
          
          <div class="setting-item">
            <div class="setting-label">
              <span class="setting-icon">🔄</span>
              <span>Reset Settings</span>
            </div>
            <button class="secondary-button" (click)="resetSettings()">
              Reset to Defaults
            </button>
          </div>
        </div>

        <div class="settings-info">
          <p><strong>Current Settings:</strong></p>
          <ul>
            <li>Theme: {{ settings.theme === 'light' ? 'Light' : 'Dark' }}</li>
            <li>Language: {{ getLanguageLabel(settings.language) }}</li>
            <li>Currency: {{ settings.currency }} ({{ getCurrencySymbol(settings.currency) }})</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Hamburger Menu -->
    <app-hamburger-menu></app-hamburger-menu>
  `,
  styles: [`
    .settings-content {
      padding: 20px 16px;
    }

    .settings-section {
      margin-bottom: 40px;
    }

    .settings-section h3 {
      font-size: 18px;
      color: #333333;
      margin-bottom: 20px;
      padding-bottom: 10px;
      border-bottom: 2px solid #e9ecef;
    }

    .setting-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px 0;
      border-bottom: 1px solid #f8f9fa;
    }

    .setting-item:last-child {
      border-bottom: none;
    }

    .setting-label {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 16px;
      color: #333333;
    }

    .setting-icon {
      font-size: 20px;
    }

    .setting-options {
      display: flex;
      gap: 10px;
    }

    .option-button {
      padding: 8px 16px;
      border: 2px solid #e9ecef;
      background-color: white;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      color: #666666;
      transition: all 0.2s ease;
    }

    .option-button.active {
      border-color: #00c851;
      background-color: #00c851;
      color: white;
    }

    .option-button:hover:not(.active) {
      border-color: #00c851;
      color: #00c851;
    }

    .setting-dropdown {
      position: relative;
    }

    .dropdown-select {
      padding: 8px 16px;
      border: 2px solid #e9ecef;
      border-radius: 6px;
      background-color: white;
      cursor: pointer;
      font-size: 14px;
      color: #333333;
      min-width: 150px;
    }

    .dropdown-select:focus {
      outline: none;
      border-color: #00c851;
    }

    .secondary-button {
      padding: 8px 16px;
      border: 2px solid #6c757d;
      background-color: white;
      color: #6c757d;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.2s ease;
    }

    .secondary-button:hover {
      background-color: #6c757d;
      color: white;
    }

    .danger-button {
      padding: 8px 16px;
      border: 2px solid #dc3545;
      background-color: white;
      color: #dc3545;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.2s ease;
    }

    .danger-button:hover {
      background-color: #dc3545;
      color: white;
    }

    .settings-info {
      margin-top: 40px;
      padding: 20px;
      background-color: #f8f9fa;
      border-radius: 8px;
      border: 1px solid #e9ecef;
    }

    .settings-info p {
      margin-bottom: 10px;
      font-weight: 600;
      color: #333333;
    }

    .settings-info ul {
      margin: 0;
      padding-left: 20px;
    }

    .settings-info li {
      margin-bottom: 5px;
      color: #666666;
    }

    /* Dark theme styles */
    :host-context(.dark-theme) .settings-section h3 {
      color: #ffffff;
      border-bottom-color: #404040;
    }

    :host-context(.dark-theme) .setting-label {
      color: #ffffff;
    }

    :host-context(.dark-theme) .setting-item {
      border-bottom-color: #2d2d2d;
    }

    :host-context(.dark-theme) .option-button {
      background-color: #2d2d2d;
      border-color: #404040;
      color: #cccccc;
    }

    :host-context(.dark-theme) .dropdown-select {
      background-color: #2d2d2d;
      border-color: #404040;
      color: #ffffff;
    }

    :host-context(.dark-theme) .secondary-button {
      background-color: #2d2d2d;
      border-color: #6c757d;
    }

    :host-context(.dark-theme) .danger-button {
      background-color: #2d2d2d;
    }

    :host-context(.dark-theme) .settings-info {
      background-color: #2d2d2d;
      border-color: #404040;
    }

    :host-context(.dark-theme) .settings-info p {
      color: #ffffff;
    }

    :host-context(.dark-theme) .settings-info li {
      color: #cccccc;
    }
  `]
})
export class SettingsComponent implements OnInit {
  settings: AppSettings = {
    theme: 'light',
    language: 'en',
    currency: 'USD'
  };

  constructor(
    private settingsService: SettingsService,
    private navigationService: NavigationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.settingsService.settings$.subscribe(settings => {
      this.settings = settings;
    });
  }

  updateTheme(theme: 'light' | 'dark'): void {
    this.settingsService.updateSettings({ theme });
  }

  updateLanguage(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const language = target.value as 'en' | 'uk' | 'es' | 'fr';
    this.settingsService.updateSettings({ language });
  }

  updateCurrency(currency: 'USD' | 'EUR' | 'UAH'): void {
    this.settingsService.updateSettings({ currency });
  }

  clearAllData(): void {
    if (confirm('Are you sure you want to clear all app data? This will remove your favorites and settings.')) {
      localStorage.clear();
      alert('All data has been cleared. The app will reload.');
      window.location.reload();
    }
  }

  resetSettings(): void {
    if (confirm('Reset all settings to default values?')) {
      this.settingsService.resetToDefaults();
    }
  }

  getLanguageLabel(language: string): string {
    return this.settingsService.getLanguageLabel(language);
  }

  getCurrencySymbol(currency: string): string {
    return this.settingsService.getCurrencySymbol(currency);
  }

  goHome(): void {
    this.router.navigate(['/']);
  }

  toggleMenu(): void {
    this.navigationService.toggleMenu();
  }
}


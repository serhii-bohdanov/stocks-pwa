import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NavigationService, MenuItem } from '../../services/navigation.service';

@Component({
  selector: 'app-hamburger-menu',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="menu-overlay" [class.open]="isMenuOpen" (click)="closeMenu()">
      <div class="menu-content" (click)="$event.stopPropagation()">
        <div class="menu-header">
          <h2>📊 Stocks PWA</h2>
          <button class="close-button" (click)="closeMenu()">✕</button>
        </div>
        
        <nav class="menu-nav">
          <div 
            *ngFor="let item of menuItems" 
            class="menu-item"
            (click)="navigateToItem(item)"
          >
            <span class="menu-icon">{{ item.icon }}</span>
            <span class="menu-label">{{ item.label }}</span>
            <span class="menu-arrow">›</span>
          </div>
        </nav>
        
        <div class="menu-footer">
          <div class="app-version">v1.0.0</div>
          <div class="data-source">Powered by Finnhub</div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .menu-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.5);
      z-index: 1000;
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
    }

    .menu-overlay.open {
      opacity: 1;
      visibility: visible;
    }

    .menu-content {
      position: absolute;
      top: 0;
      left: 0;
      width: 280px;
      height: 100%;
      background-color: #ffffff;
      box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
      transform: translateX(-100%);
      transition: transform 0.3s ease;
      display: flex;
      flex-direction: column;
    }

    .menu-overlay.open .menu-content {
      transform: translateX(0);
    }

    .menu-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px;
      border-bottom: 1px solid #f0f0f0;
      background-color: #f8f9fa;
    }

    .menu-header h2 {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
      color: #333333;
    }

    .close-button {
      background: none;
      border: none;
      font-size: 24px;
      color: #666666;
      cursor: pointer;
      padding: 5px;
      border-radius: 4px;
      transition: background-color 0.2s ease;
    }

    .close-button:hover {
      background-color: #e9ecef;
    }

    .menu-nav {
      flex: 1;
      padding: 10px 0;
    }

    .menu-item {
      display: flex;
      align-items: center;
      padding: 15px 20px;
      cursor: pointer;
      transition: background-color 0.2s ease;
      border-bottom: 1px solid #f8f9fa;
    }

    .menu-item:hover {
      background-color: #f8f9fa;
    }

    .menu-item:last-child {
      border-bottom: none;
    }

    .menu-icon {
      font-size: 20px;
      margin-right: 15px;
      width: 25px;
      text-align: center;
    }

    .menu-label {
      flex: 1;
      font-size: 16px;
      font-weight: 500;
      color: #333333;
    }

    .menu-arrow {
      font-size: 18px;
      color: #999999;
    }

    .menu-footer {
      padding: 20px;
      border-top: 1px solid #f0f0f0;
      background-color: #f8f9fa;
      text-align: center;
    }

    .app-version {
      font-size: 12px;
      color: #999999;
      margin-bottom: 5px;
    }

    .data-source {
      font-size: 12px;
      color: #666666;
    }

    /* Dark theme styles */
    :host-context(.dark-theme) .menu-content {
      background-color: #1a1a1a;
      color: #ffffff;
    }

    :host-context(.dark-theme) .menu-header {
      background-color: #2d2d2d;
      border-bottom-color: #404040;
    }

    :host-context(.dark-theme) .menu-header h2 {
      color: #ffffff;
    }

    :host-context(.dark-theme) .close-button {
      color: #cccccc;
    }

    :host-context(.dark-theme) .close-button:hover {
      background-color: #404040;
    }

    :host-context(.dark-theme) .menu-item {
      border-bottom-color: #2d2d2d;
    }

    :host-context(.dark-theme) .menu-item:hover {
      background-color: #2d2d2d;
    }

    :host-context(.dark-theme) .menu-label {
      color: #ffffff;
    }

    :host-context(.dark-theme) .menu-arrow {
      color: #cccccc;
    }

    :host-context(.dark-theme) .menu-footer {
      background-color: #2d2d2d;
      border-top-color: #404040;
    }
  `]
})
export class HamburgerMenuComponent implements OnInit {
  isMenuOpen = false;
  menuItems: MenuItem[] = [];

  constructor(
    private navigationService: NavigationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.menuItems = this.navigationService.getMenuItems();
    
    this.navigationService.isMenuOpen$.subscribe(isOpen => {
      this.isMenuOpen = isOpen;
    });
  }

  navigateToItem(item: MenuItem): void {
    if (item.route) {
      this.router.navigate([item.route]);
    } else if (item.action) {
      item.action();
    }
    this.closeMenu();
  }

  closeMenu(): void {
    this.navigationService.closeMenu();
  }
}


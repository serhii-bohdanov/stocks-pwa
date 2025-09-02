import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NavigationService } from '../../services/navigation.service';
import { HamburgerMenuComponent } from '../../components/hamburger-menu/hamburger-menu.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, HamburgerMenuComponent],
  template: `
    <div class="container">
      <!-- Header -->
      <header class="header">
        <button class="back-button" (click)="goHome()">← Back</button>
        <h1>About</h1>
        <button class="menu-button" (click)="toggleMenu()">
          <div class="menu-icon">
            <div class="menu-line"></div>
            <div class="menu-line"></div>
            <div class="menu-line"></div>
          </div>
        </button>
      </header>

      <!-- About Content -->
      <div class="about-content">
        <div class="app-logo">📊</div>
        <h2>Stocks PWA</h2>
        <p class="app-version">Version 1.0.0</p>

        <div class="about-section">
          <h3>About the Application</h3>
          <p>
            Stocks PWA is a Progressive Web Application designed to provide real-time stock market data 
            and analytics. Track your favorite stocks, view interactive charts, and stay updated with 
            the latest market trends.
          </p>
        </div>

        <div class="about-section">
          <h3>Features</h3>
          <ul>
            <li>📈 Real-time stock prices for 20 major companies</li>
            <li>⭐ Favorites management</li>
            <li>📊 Interactive charts with historical data</li>
            <li>🔍 Quick search functionality</li>
            <li>📰 Latest financial news</li>
            <li>🌓 Dark/Light theme support</li>
            <li>🌍 Multi-language support</li>
            <li>💰 Multiple currency options</li>
            <li>📱 PWA - Install as native app</li>
            <li>🔄 Offline functionality</li>
          </ul>
        </div>

        <div class="about-section">
          <h3>Data Source</h3>
          <p>
            Market data is provided by <strong>Finnhub Stock API</strong>, a leading provider of 
            real-time financial market data. All stock prices, company information, and market 
            data are sourced from professional-grade financial data feeds.
          </p>
          <a href="https://finnhub.io" target="_blank" class="external-link">
            Visit Finnhub.io →
          </a>
        </div>

        <div class="about-section">
          <h3>Technology Stack</h3>
          <ul>
            <li><strong>Frontend:</strong> Angular 17 with TypeScript</li>
            <li><strong>Charts:</strong> Chart.js for interactive visualizations</li>
            <li><strong>PWA:</strong> Angular Service Worker</li>
            <li><strong>API:</strong> Finnhub Stock API</li>
            <li><strong>Storage:</strong> Local Storage for favorites and settings</li>
            <li><strong>Styling:</strong> Custom CSS with responsive design</li>
          </ul>
        </div>

        <div class="about-section">
          <h3>Contact & Feedback</h3>
          <p>
            We value your feedback and suggestions. If you encounter any issues or have 
            ideas for improvement, please reach out to us.
          </p>
          <div class="contact-buttons">
            <button class="contact-button" (click)="sendFeedback()">
              📧 Send Feedback
            </button>
            <button class="contact-button" (click)="reportIssue()">
              🐛 Report Issue
            </button>
          </div>
        </div>

        <div class="about-section">
          <h3>Legal</h3>
          <p class="legal-text">
            This application is for educational and informational purposes only. 
            Stock data is provided for reference and should not be considered as 
            investment advice. Please consult with a financial advisor before making 
            investment decisions.
          </p>
        </div>

        <div class="about-footer">
          <p>© 2025 Stocks PWA. Built with ❤️ for investors.</p>
          <p class="build-info">
            Build: {{ buildDate }} | API: Finnhub v1.0
          </p>
        </div>
      </div>
    </div>

    <!-- Hamburger Menu -->
    <app-hamburger-menu></app-hamburger-menu>
  `,
  styles: [`
    .about-content {
      padding: 20px 16px;
      text-align: center;
    }

    .app-logo {
      font-size: 64px;
      margin-bottom: 20px;
    }

    .about-content h2 {
      font-size: 28px;
      color: #333333;
      margin-bottom: 10px;
    }

    .app-version {
      font-size: 16px;
      color: #666666;
      margin-bottom: 40px;
    }

    .about-section {
      text-align: left;
      margin-bottom: 30px;
      padding: 20px;
      background-color: #f8f9fa;
      border-radius: 8px;
      border: 1px solid #e9ecef;
    }

    .about-section h3 {
      font-size: 20px;
      color: #333333;
      margin-bottom: 15px;
    }

    .about-section p {
      font-size: 16px;
      color: #666666;
      line-height: 1.6;
      margin-bottom: 15px;
    }

    .about-section ul {
      padding-left: 20px;
      margin-bottom: 15px;
    }

    .about-section li {
      font-size: 16px;
      color: #666666;
      line-height: 1.6;
      margin-bottom: 8px;
    }

    .external-link {
      display: inline-block;
      color: #00c851;
      text-decoration: none;
      font-weight: 600;
      border-bottom: 2px solid transparent;
      transition: border-color 0.2s ease;
    }

    .external-link:hover {
      border-bottom-color: #00c851;
    }

    .contact-buttons {
      display: flex;
      gap: 15px;
      margin-top: 20px;
    }

    .contact-button {
      flex: 1;
      padding: 12px 20px;
      background-color: #00c851;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 600;
      transition: background-color 0.2s ease;
    }

    .contact-button:hover {
      background-color: #00a844;
    }

    .legal-text {
      font-size: 14px !important;
      color: #999999 !important;
      font-style: italic;
    }

    .about-footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 2px solid #e9ecef;
    }

    .about-footer p {
      font-size: 14px;
      color: #666666;
      margin-bottom: 5px;
    }

    .build-info {
      font-size: 12px !important;
      color: #999999 !important;
    }

    /* Dark theme styles */
    :host-context(.dark-theme) .about-content h2 {
      color: #ffffff;
    }

    :host-context(.dark-theme) .about-section {
      background-color: #2d2d2d;
      border-color: #404040;
    }

    :host-context(.dark-theme) .about-section h3 {
      color: #ffffff;
    }

    :host-context(.dark-theme) .about-section p {
      color: #cccccc;
    }

    :host-context(.dark-theme) .about-section li {
      color: #cccccc;
    }

    :host-context(.dark-theme) .about-footer {
      border-top-color: #404040;
    }

    :host-context(.dark-theme) .about-footer p {
      color: #cccccc;
    }

    @media (max-width: 480px) {
      .contact-buttons {
        flex-direction: column;
      }
    }
  `]
})
export class AboutComponent {
  buildDate = new Date().toLocaleDateString();

  constructor(
    private navigationService: NavigationService,
    private router: Router
  ) {}

  sendFeedback(): void {
    const subject = encodeURIComponent('Stocks PWA Feedback');
    const body = encodeURIComponent('Hi,\n\nI have feedback about the Stocks PWA app:\n\n');
    window.open(`mailto:feedback@stockspwa.com?subject=${subject}&body=${body}`, '_blank');
  }

  reportIssue(): void {
    const subject = encodeURIComponent('Stocks PWA Issue Report');
    const body = encodeURIComponent('Hi,\n\nI found an issue in the Stocks PWA app:\n\nSteps to reproduce:\n1. \n2. \n3. \n\nExpected behavior:\n\nActual behavior:\n\n');
    window.open(`mailto:support@stockspwa.com?subject=${subject}&body=${body}`, '_blank');
  }

  goHome(): void {
    this.router.navigate(['/']);
  }

  toggleMenu(): void {
    this.navigationService.toggleMenu();
  }
}


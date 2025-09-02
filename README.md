# Stocks PWA

A Progressive Web Application for tracking public stock prices of major companies.

## Features

- Real-time stock price tracking for 20 major public companies
- Interactive charts for detailed stock analysis
- Mobile-first responsive design
- Offline capability with service worker
- PWA features for native app-like experience

## Companies Tracked

The app tracks the following 20 public companies:
1. Google (GOOGL)
2. Amazon (AMZN)
3. NVIDIA (NVDA)
4. Apple (AAPL)
5. Microsoft (MSFT)
6. Tesla (TSLA)
7. Meta (META)
8. Netflix (NFLX)
9. Adobe (ADBE)
10. Salesforce (CRM)
11. Intel (INTC)
12. AMD (AMD)
13. Oracle (ORCL)
14. IBM (IBM)
15. Cisco (CSCO)
16. PayPal (PYPL)
17. Zoom (ZM)
18. Spotify (SPOT)
19. Uber (UBER)
20. Airbnb (ABNB)

## Technology Stack

- **Frontend**: Angular 17 with TypeScript
- **UI**: CSS with minimalist design
- **Charts**: Chart.js for interactive stock charts
- **PWA**: Angular Service Worker for offline functionality
- **Build**: Angular CLI with webpack

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Angular CLI 17+

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd stocks-pwa
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:4200`

### Building for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### PWA Features

The app includes:
- Web App Manifest for installability
- Service Worker for offline functionality
- Responsive design for all screen sizes
- App-like navigation and interactions

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── stock-list/         # Main stock listing component
│   │   └── stock-detail/       # Individual stock detail with chart
│   ├── models/                 # TypeScript interfaces
│   ├── services/               # Data services
│   └── app.routes.ts          # Application routing
├── assets/
│   └── icons/                 # PWA icons
├── environments/              # Environment configurations
├── manifest.json             # PWA manifest
└── styles.css               # Global styles
```

## Design

The app follows a minimalist design inspired by modern financial applications:
- Clean white background
- Black text for primary content
- Green color for positive stock changes
- Simple, readable typography
- Mobile-first responsive layout

## Data

Currently uses mock data for demonstration purposes. In a production environment, this would be connected to a real stock market API such as:
- Alpha Vantage
- Yahoo Finance API
- IEX Cloud
- Finnhub

## License

This project is for educational and demonstration purposes.


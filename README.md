# RustChain Dashboard 🦀

Real-time statistics dashboard for the RustChain blockchain.

## Features

- ⏱️ Current epoch tracking
- ⛏️ Active miner count
- 💰 Total RTC supply
- 📊 Transaction statistics
- 📈 Network difficulty
- ⚡ Network hashrate
- 🔄 Auto-refresh every 30 seconds
- 📱 Mobile responsive design

## Tech Stack

- React 18
- Vite (fast build tool)
- CSS (inline styles for simplicity)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Build for Production

```bash
npm run build
```

## Deployment

The dashboard can be deployed to any static hosting:
- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages

## API Integration

Currently using mock data for demonstration. To connect to real RustChain nodes:

1. Update `API_BASE` in `App.jsx`
2. Implement actual API calls to RustChain RPC endpoints
3. Add error handling and retry logic

## Bounty

This project was created for RustChain Bounty #1600 (5 RTC).

## License

MIT

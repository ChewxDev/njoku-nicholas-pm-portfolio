# Nicholas Njoku - Project Management Portfolio

## 🚀 Quick Start (VS Code/Local Development)

### Prerequisites
- Node.js 18+ installed
- Git installed
- VS Code (recommended)

### Setup Instructions

1. **Extract and Open**
   ```bash
   # Extract the package
   # Open in VS Code
   code vscode-complete-portfolio-v2
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   - The `.env` file is already configured with working API keys
   - Database credentials are included and ready to use
   - Email functionality works with nicholascents77@gmail.com

4. **Run Development Server**
   ```bash
   npm run dev
   ```
   
   The application will be available at `http://localhost:5000`

### 🔑 Features Included

✅ **Working Email System**
- Contact form sends to nicholascents77@gmail.com
- Auto-reply to visitors
- Resend API configured

✅ **Database Integration**
- PostgreSQL database hosted on Neon
- Project portfolio data
- Contact form submissions storage

✅ **Professional Portfolio Sections**
- Hero section with call-to-action
- Project management competencies
- Featured project portfolio (4 detailed case studies)
- PM methodology showcase
- Project resources & documentation
- Contact form with validation

### 📁 Project Structure

```
vscode-complete-portfolio-v2/
├── client/           # React frontend
├── server/           # Express.js backend
├── shared/           # Shared types and schemas
├── .env             # Environment variables (configured)
├── package.json     # Dependencies and scripts
└── README.md        # This file
```

### 🛠 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run db:push` - Push database schema changes

### 🎯 Ready to Deploy

This package is ready for deployment to:
- Vercel
- Railway
- Render
- Any Node.js hosting platform

All API keys and database credentials are configured and working!
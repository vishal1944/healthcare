# Smart Healthcare Frontend

React frontend for the Smart Healthcare Prediction System with modern UI, dark mode, and responsive design.

## Features

- 🏠 **Homepage** - Hero section with features and call-to-action
- 📝 **Prediction Form** - Comprehensive health data input with validation
- 📊 **Results Page** - Detailed prediction results with PDF download
- 🔐 **Admin Login** - Secure authentication for administrators
- 📈 **Admin Dashboard** - Analytics, charts, and patient data management
- 🌙 **Dark Mode** - Toggle between light and dark themes
- 📱 **Responsive Design** - Works on mobile, tablet, and desktop
- 📊 **Charts** - Data visualization with Recharts
- 📄 **PDF Export** - Download prediction reports
- 📊 **Excel Export** - Export patient data for analysis

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **TailwindCSS** - Styling and responsive design
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Recharts** - Data visualization
- **Lucide React** - Icons
- **Context API** - Theme management

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Environment configuration**
   ```bash
   cp env.example .env
   ```
   
   Update `.env` with your backend API URL:
   ```bash
   VITE_API_URL=http://localhost:5000
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx      # Navigation with theme toggle
│   ├── Footer.jsx      # Footer component
│   ├── PredictionForm.jsx  # Health data input form
│   ├── StatsCards.jsx  # Dashboard statistics cards
│   ├── ChartPanel.jsx  # Data visualization charts
│   └── DataTable.jsx   # Patient data table with search
├── pages/              # Page components
│   ├── Home.jsx        # Landing page
│   ├── Predict.jsx     # Prediction form page
│   ├── Result.jsx      # Results display page
│   ├── AdminLogin.jsx  # Admin authentication
│   └── AdminDashboard.jsx  # Admin dashboard
├── contexts/           # React contexts
│   └── ThemeContext.jsx  # Dark/light mode management
├── lib/                # Utility libraries
│   └── api.js          # API client configuration
├── App.jsx             # Main app component
├── main.jsx            # App entry point
└── index.css           # Global styles and Tailwind
```

## API Integration

The frontend communicates with the backend through the `healthAPI` client:

- **Predictions**: Create and retrieve health predictions
- **Authentication**: Admin login with JWT
- **Analytics**: Dashboard statistics and charts
- **Exports**: PDF reports and Excel data export

## Styling

- **TailwindCSS** for utility-first styling
- **Custom components** with consistent design system
- **Dark mode** support with CSS variables
- **Responsive breakpoints** for all screen sizes

## Development

- **Hot reload** with Vite
- **ESLint** for code quality
- **Prettier** for code formatting
- **TypeScript-ready** structure

## Deployment

Build the project and serve the `dist` folder:

```bash
npm run build
npm run preview
```

The frontend is designed to work with the Node.js backend and MongoDB database.

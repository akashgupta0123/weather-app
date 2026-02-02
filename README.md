### `README.md`
````markdown
# Weather Forecast App

A modern, full-featured weather forecast application built with React, Firebase, and OpenWeatherMap API.

## Features

- 🔐 **Firebase Authentication** - Secure email/password authentication
- 🌤️ **Current Weather** - Real-time weather data for any city
- ⏰ **Hourly Forecast** - 24-hour weather predictions
- 📅 **7-Day Forecast** - Weekly weather outlook
- 📊 **Temperature Charts** - Visual temperature trends using Recharts
- 💾 **User Preferences** - Save temperature units and last searched city in Firestore
- 🌓 **Dark Mode** - Toggle between light and dark themes
- 📱 **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- ⚡ **Fast & Modern** - Built with Vite for lightning-fast development

## Tech Stack

- **Frontend**: React 18, React Router 6
- **Styling**: Tailwind CSS
- **Authentication**: Firebase Auth
- **Database**: Firebase Firestore
- **Weather Data**: OpenWeatherMap API
- **Charts**: Recharts
- **Icons**: Lucide React
- **Build Tool**: Vite

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16 or higher)
- npm or yarn
- A Firebase account
- An OpenWeatherMap API key

## Installation & Setup

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd weather-forecast-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use an existing one
3. Enable **Email/Password Authentication**:
   - Navigate to Authentication → Sign-in method
   - Enable Email/Password provider
4. Create a **Firestore Database**:
   - Navigate to Firestore Database
   - Create database in production mode
   - Start in test mode for development (update rules later)
5. Get your Firebase configuration:
   - Go to Project Settings → General
   - Scroll down to "Your apps"
   - Click on the web icon (</>) to create a web app
   - Copy the configuration object

### 4. OpenWeatherMap API Setup

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Generate an API key from your account dashboard

### 5. Environment Variables

Create a `.env` file in the root directory and add your credentials:
```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
VITE_OPENWEATHER_API_KEY=your_openweathermap_api_key
```

### 6. Firestore Security Rules (Optional but Recommended)

Update your Firestore security rules for production:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### 7. Run the application
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Building for Production
```bash
npm run build
```

The production-ready files will be in the `dist` folder.

To preview the production build:
```bash
npm run preview
```

## Project Structure
````
weather-forecast-app/
├── src/
│   ├── components/        # Reusable components
│   │   ├── auth/         # Authentication components
│   │   ├── layout/       # Layout components (Navbar, Footer)
│   │   ├── ui/           # UI components (Button, Card, Input, etc.)
│   │   └── weather/      # Weather-specific components
│   ├── pages/            # Page components
│   ├── hooks/            # Custom React hooks
│   ├── services/         # API services (weather, Firestore)
│   ├── firebase/         # Firebase configuration
│   ├── context/          # React context providers
│   ├── utils/            # Utility functions and constants
│   ├── App.jsx           # Main app component
│   ├── main.jsx          # App entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── .env                  # Environment variables (create this)
├── .env.example          # Example environment variables
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind CSS configuration
└── README.md             # This file
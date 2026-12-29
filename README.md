# 🌤️ Cloudscape — Weather App

A modern, responsive weather application built with React that brings real-time weather updates to life through dynamic themes, smooth animations, and an intuitive interface.

🔗 **Live Demo:** https://cloudscape-weather-app.onrender.com

## ✨ Features

- **Live Weather Updates** — Get current weather information for your searched city.
- **City Search** — Find weather conditions for different locations.
- **Current Location** — Detect your location and retrieve local weather information.
- **5-Day Forecast** — Explore upcoming weather conditions.
- **Dynamic Weather Themes** — Backgrounds and visual elements adapt to weather conditions.
- **Weather Animations** — Animated visual effects for an engaging experience.
- **Responsive Design** — Optimized for desktop, tablet, and mobile screens.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| Vite | Development and build tool |
| CSS3 | Styling, animations and responsive layouts |
| OpenWeatherMap API | Weather data |
| Render | Deployment |

## 🚀 Getting Started

Follow these steps to run Cloudscape locally.

### Prerequisites

- Node.js and npm
- An OpenWeatherMap API key

### 1. Clone the repository

```bash
git clone https://github.com/fahee-cse/cloudscape-weather-app.git
```

### 2. Navigate to the project directory

```bash
cd cloudscape-weather-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the root directory and add:

```env
VITE_WEATHER_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with your own OpenWeatherMap API key.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to explore the application.

## 🔑 API Configuration & Security

Cloudscape uses the OpenWeatherMap API to retrieve weather information.

**Important:** Vite variables prefixed with `VITE_` are included in the client-side build and can be accessed through browser developer tools. Do not treat this variable as a secret.

For production applications, consider using a backend API proxy to protect API credentials. Monitor API usage and apply any restrictions supported by your API provider.

Never commit your actual API key to GitHub.

## 🌐 Deployment

The application is deployed as a static site using Render.

🔗 **Live Application:** https://cloudscape-weather-app.onrender.com

## 👩‍💻 Developer

**Faheema Rahman A**

- GitHub: https://github.com/fahee-cse
- Portfolio: https://faheema-portfolio.onrender.com

---

*Built with React, JavaScript and a little love for beautiful weather experiences. ☁️*

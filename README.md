# MyShopLite

A lightweight, cross-platform e-commerce mobile application built with React Native and Expo. Browse products, view details, and manage your favorite items with a clean and intuitive interface.

## 🚀 Features

- **Product Browsing**: Browse through a curated list of products
- **Product Details**: View detailed information about each product
- **Favorites**: Add/remove products to/from your favorites list
- **Persistent Storage**: Local data persistence using AsyncStorage
- **Cross-Platform**: Supports iOS, Android, and Web
- **Deep Linking**: Direct navigation to specific products
- **Modern UI**: Clean and responsive design

## 🛠 Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **Navigation**: React Navigation (Stack & Tab)
- **Storage**: AsyncStorage
- **API**: Axios for HTTP requests
- **Testing**: Jest with React Native Testing Library
- **Icons**: Expo Vector Icons

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v22 or higher)
- **npm** or **yarn**
- **Expo CLI**: `npm install -g @expo/cli`
- **iOS Simulator** (for iOS development)
- **Android Studio** (for Android development)

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd MyShopLite
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

## 📱 Running the App

### Development Mode
```bash
npm start
```

### Platform-Specific
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

### Expo Go App
1. Install the **Expo Go** app on your device
2. Scan the QR code displayed in the terminal
3. The app will load on your device/simulator

## 🧪 Testing

Run the test suite:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## 🔧 Available Scripts

- `npm start` - Start the Expo development server
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator
- `npm run web` - Run on web browser
- `npm test` - Run test suite
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Generate test coverage report

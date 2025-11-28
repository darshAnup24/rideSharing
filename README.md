# CommuteCircle - Community-Based Ride Sharing Platform

A professional React Native (Expo) ride sharing application with a blue and white theme, designed for community-based carpooling.

## Features

- **20 Complete Screens**: All navigation screens are set up and ready for development
- **Professional Theme**: Blue (#1E6BE8) and white color scheme
- **Smooth Navigation**: React Navigation with native stack navigator
- **Animated Splash Screen**: Beautiful fade-in animation on app launch

## Project Structure

```
rideSharing/
├── src/
│   └── screens/
│       ├── SplashScreen.js
│       ├── LoginScreen.js
│       ├── SignupScreen.js
│       ├── OTPVerificationScreen.js
│       ├── CommunityVerificationScreen.js
│       ├── HomeScreen.js
│       ├── FindRideScreen.js
│       ├── OfferRideScreen.js
│       ├── RideDetailsScreen.js
│       ├── RideConfirmationScreen.js
│       ├── MyRidesScreen.js
│       ├── RideTrackingScreen.js
│       ├── ChatScreen.js
│       ├── ProfileScreen.js
│       ├── EditProfileScreen.js
│       ├── VerificationStatusScreen.js
│       ├── CommunitySelectionScreen.js
│       ├── SettingsScreen.js
│       ├── ReportUserScreen.js
│       └── HelpScreen.js
├── App.js
└── package.json
```

## Getting Started

### Prerequisites

- Node.js installed
- Expo CLI
- iOS Simulator or Android Emulator (or Expo Go app on physical device)

### Installation

Dependencies are already installed. To run the app:

```bash
# Start the development server
npm start

# Run on Android
npm run android

# Run on iOS (macOS only)
npm run ios

# Run on web
npm run web
```

### Using Expo Go

1. Install Expo Go on your iOS or Android device
2. Run `npm start`
3. Scan the QR code with your device

## Screens Overview

1. **SplashScreen** - Animated welcome screen with app logo
2. **LoginScreen** - User authentication
3. **SignupScreen** - New user registration
4. **OTPVerificationScreen** - Phone/email verification
5. **CommunityVerificationScreen** - Community membership verification
6. **HomeScreen** - Main dashboard
7. **FindRideScreen** - Search for available rides
8. **OfferRideScreen** - Create a new ride offer
9. **RideDetailsScreen** - View ride information
10. **RideConfirmationScreen** - Confirm ride booking
11. **MyRidesScreen** - View user's rides history
12. **RideTrackingScreen** - Real-time ride tracking
13. **ChatScreen** - In-app messaging
14. **ProfileScreen** - User profile view
15. **EditProfileScreen** - Update profile information
16. **VerificationStatusScreen** - Check verification status
17. **CommunitySelectionScreen** - Choose community groups
18. **SettingsScreen** - App settings and preferences
19. **ReportUserScreen** - Report inappropriate behavior
20. **HelpScreen** - Help and support resources

## Theme Colors

- **Primary Blue**: #1E6BE8
- **White**: #FFFFFF
- **Text Gray**: #666666

## Next Steps

Each screen is currently a placeholder. You can now:

1. Implement UI components for each screen
2. Add form validation and state management
3. Integrate with backend APIs
4. Add maps integration for ride tracking
5. Implement real-time chat functionality
6. Add authentication (Firebase, Auth0, etc.)
7. Integrate payment systems

## Technologies

- React Native
- Expo SDK 54
- React Navigation 6
- Functional Components with Hooks

## Development Tips

- All screens use functional components
- StyleSheet for styling
- Navigation prop is available in all screens
- Consistent blue/white theme across all screens

---

Built with ❤️ using React Native and Expo

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import screens
import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import OTPVerificationScreen from './src/screens/OTPVerificationScreen';
import CommunityVerificationScreen from './src/screens/CommunityVerificationScreen';
import TabsNavigator from './src/navigation/TabsNavigator';
import FindRideScreen from './src/screens/FindRideScreen';
import OfferRideScreen from './src/screens/OfferRideScreen';
import RideDetailsScreen from './src/screens/RideDetailsScreen';
import RideConfirmationScreen from './src/screens/RideConfirmationScreen';
import RideTrackingScreen from './src/screens/RideTrackingScreen';
import ChatScreen from './src/screens/ChatScreen';
import EditProfileScreen from './src/screens/EditProfileScreen';
import VerificationStatusScreen from './src/screens/VerificationStatusScreen';
import CommunitySelectionScreen from './src/screens/CommunitySelectionScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import ReportUserScreen from './src/screens/ReportUserScreen';
import HelpScreen from './src/screens/HelpScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1E6BE8',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Splash" 
          component={SplashScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Login" 
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Signup" 
          component={SignupScreen}
          options={{ title: 'Sign Up' }}
        />
        <Stack.Screen 
          name="OTPVerification" 
          component={OTPVerificationScreen}
          options={{ title: 'OTP Verification' }}
        />
        <Stack.Screen 
          name="CommunityVerification" 
          component={CommunityVerificationScreen}
          options={{ title: 'Community Verification' }}
        />
        <Stack.Screen 
          name="MainApp" 
          component={TabsNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="FindRide" 
          component={FindRideScreen}
          options={{ title: 'Find a Ride' }}
        />
        <Stack.Screen 
          name="OfferRide" 
          component={OfferRideScreen}
          options={{ title: 'Offer a Ride' }}
        />
        <Stack.Screen 
          name="RideDetails" 
          component={RideDetailsScreen}
          options={{ title: 'Ride Details' }}
        />
        <Stack.Screen 
          name="RideConfirmation" 
          component={RideConfirmationScreen}
          options={{ title: 'Ride Confirmation' }}
        />
        <Stack.Screen 
          name="RideTracking" 
          component={RideTrackingScreen}
          options={{ title: 'Track Ride' }}
        />
        <Stack.Screen 
          name="Chat" 
          component={ChatScreen}
          options={{ title: 'Chat' }}
        />
        <Stack.Screen 
          name="EditProfile" 
          component={EditProfileScreen}
          options={{ title: 'Edit Profile' }}
        />
        <Stack.Screen 
          name="VerificationStatus" 
          component={VerificationStatusScreen}
          options={{ title: 'Verification Status' }}
        />
        <Stack.Screen 
          name="CommunitySelection" 
          component={CommunitySelectionScreen}
          options={{ title: 'Select Community' }}
        />
        <Stack.Screen 
          name="Settings" 
          component={SettingsScreen}
          options={{ title: 'Settings' }}
        />
        <Stack.Screen 
          name="ReportUser" 
          component={ReportUserScreen}
          options={{ title: 'Report User' }}
        />
        <Stack.Screen 
          name="Help" 
          component={HelpScreen}
          options={{ title: 'Help & Support' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

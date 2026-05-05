import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/Auth/LoginScreen';
import SignupScreen from '../screens/Auth/SignupScreen';
import HomeScreen from '../screens/HomeScreen';
import CreateJoinMeeting from '../screens/Meeting/CreateJoinMeeting';
import MeetingScreen from '../screens/Meeting/MeetingScreen';
import SummaryScreen from '../screens/Meeting/SummaryScreen';
import ChatbotScreen from '../screens/ChatbotScreen';
import TranslateScreen from '../screens/TranslateScreen';
import HistoryScreen from '../screens/HistoryScreen';
import ProfileScreen from '../screens/ProfileScreen';




const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>

        <Stack.Screen
          name="Splash"
          component={SplashScreen}
        />

        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />

        <Stack.Screen
          name="Signup"
          component={SignupScreen}
        />

        <Stack.Screen name="Home" component={HomeScreen} />

        <Stack.Screen
          name="CreateJoinMeeting"
          component={CreateJoinMeeting}
        />

        <Stack.Screen
          name="MeetingScreen"
          component={MeetingScreen} />

        <Stack.Screen name="Summary"
          component={SummaryScreen} />

        <Stack.Screen
          name="Chatbot"
          component={ChatbotScreen}
        />

        <Stack.Screen
          name="Translate"
          component={TranslateScreen}
        />

        <Stack.Screen
          name="History"
          component={HistoryScreen}
          options={{ headerShown: false }}
        />


        <Stack.Screen
          name="Profile"
          component={ProfileScreen}
        />


      </Stack.Navigator>
    </NavigationContainer>
  );
}

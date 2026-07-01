import React from 'react';
import { useAuth } from '../context/AuthContext';
import AuthNavigator from './AuthNavigator';
import MainTabNavigator from './MainTabNavigator';

export default function AppNavigator() {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? <MainTabNavigator /> : <AuthNavigator />;
}
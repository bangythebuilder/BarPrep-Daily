import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Index() {
  const [onboardingCompleted, setOnboardingCompleted] = useState(null);

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  const checkOnboardingStatus = async () => {
    try {
      const completed = await AsyncStorage.getItem("onboardingCompleted");
      console.log("🔍 Onboarding status check:", completed);
      setOnboardingCompleted(completed === "true");
    } catch (error) {
      console.error("Error checking onboarding status:", error);
      setOnboardingCompleted(false);
    }
  };

  // Show nothing while checking onboarding status
  if (onboardingCompleted === null) {
    return null;
  }

  // Redirect based on onboarding status
  if (onboardingCompleted) {
    return <Redirect href="/(tabs)/today" />;
  } else {
    return <Redirect href="/onboarding" />;
  }
}
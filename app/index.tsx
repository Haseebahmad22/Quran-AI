import { useState } from 'react';
import { Redirect } from 'expo-router';
import { useAppStore } from '../src/store/useAppStore';
import AnimatedSplashScreen from '../components/AnimatedSplashScreen';

export default function Index() {
  const hasCompletedOnboarding = useAppStore((state) => state.hasCompletedOnboarding);
  const [isAnimationComplete, setIsAnimationComplete] = useState(false);

  const handleAnimationFinish = () => {
    setIsAnimationComplete(true);
  };

  if (!isAnimationComplete) {
    return <AnimatedSplashScreen onFinish={handleAnimationFinish} />;
  }

  if (hasCompletedOnboarding) {
    return <Redirect href="/(tabs)" />;   
  }

  return <Redirect href={"/onboarding" as any} />;
}

// import { Stack } from "expo-router";
// import "react-native-reanimated";
// import * as SplashScreen from 'expo-splash-screen';



// export default function RootLayout() {
//   return <Stack screenOptions={{
//     headerShown: false
//   }}/>;
// }


import { useEffect, useState } from 'react';
import { Stack } from "expo-router";
import "react-native-reanimated";
import * as SplashScreen from 'expo-splash-screen';

// Keep splash screen visible
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        // Add any initialization logic here
        // For example: check auth status, load fonts, etc.
        
        // Simulate some loading time
        await new Promise(resolve => setTimeout(resolve, 1000));
        
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
        // Hide the splash screen
        await SplashScreen.hideAsync();
      }
    }

    prepare();
  }, []);

  if (!appIsReady) {
    return null; // Keep showing native splash screen
  }

  return (
    <Stack screenOptions={{
      headerShown: false
    }} />
  );
}
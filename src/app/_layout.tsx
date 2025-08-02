import React, { useCallback } from 'react';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native-unistyles';
import { StatusBar } from 'expo-status-bar'
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.preventAutoHideAsync();

SplashScreen.setOptions({
  duration: 1000,
  fade: true,
});

export default function RootLayout() {

  const onLayoutRootView = useCallback(() => {
    SplashScreen.hide();
  }, []);

  return (
    <>
      <GestureHandlerRootView 
        style={styles.root} 
        onLayout={onLayoutRootView}
      >
        <Stack />
      </GestureHandlerRootView>
      <StatusBar style="auto" />
    </>
  );
} 

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
  },
}));
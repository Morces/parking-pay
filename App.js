import React, { useEffect, useState } from "react";
import { View, Platform } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

import SplashScreen from "./screens/SplashScreen.js";
import HomeScreen from "./screens/Homescreen.js";
import QRScanScreen from "./screens/QRScanScreen.js";
import TicketScreen from "./screens/TicketScreen.js";
import PaymentScreen from "./screens/PaymentScreen.js";
import PaymentStatusScreen from "./screens/PaymentStatus.js";
import { commonStyles } from "./styles/commonStyles.js";

const Stack = createNativeStackNavigator();

const STORAGE_KEY = "emulated_device";

function RootNavigator() {
  const actualInsets = useSafeAreaInsets();
  const [storedEmulate, setStoredEmulate] = useState(null);

  useEffect(() => {
    if (Platform.OS === "web") {
      const urlParams = new URLSearchParams(window.location.search);
      const emulate = urlParams.get("emulate");

      if (emulate) {
        localStorage.setItem(STORAGE_KEY, emulate);
        setStoredEmulate(emulate);
      } else {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          setStoredEmulate(stored);
        }
      }
    }
  }, []);

  let insetsToUse = actualInsets;

  if (Platform.OS === "web") {
    const simulatedInsets = {
      ios: { top: 10, bottom: 20, left: 0, right: 0 },
      android: { top: 10, bottom: 0, left: 0, right: 0 },
    };

    insetsToUse = storedEmulate
      ? simulatedInsets[storedEmulate] || actualInsets
      : actualInsets;
  }

  return (
    <SafeAreaView
      style={[
        commonStyles.wrapper,
        {
          paddingLeft: insetsToUse.left,
          paddingRight: insetsToUse.right,
        },
      ]}
    >
      <StatusBar animated style="dark" />
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="QRScan" component={QRScanScreen} />
        <Stack.Screen name="Ticket" component={TicketScreen} />
        <Stack.Screen
          name="Payment"
          component={PaymentScreen}
          options={{ animation: "slide_from_bottom" }}
        />
        <Stack.Screen name="PaymentStatus" component={PaymentStatusScreen} />
      </Stack.Navigator>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

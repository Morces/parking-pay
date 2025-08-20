import React, { useEffect } from "react";
import { View, StyleSheet, Image, Text, Pressable } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withDelay,
} from "react-native-reanimated";
import { colors } from "../styles/commonStyles";

export default function SplashScreen({ navigation }) {
  const logoScale = useSharedValue(0);
  const logoOpacity = useSharedValue(0);
  const descOpacity = useSharedValue(0);
  const buttonOpacity = useSharedValue(0);
  const mediciOpacity = useSharedValue(0);

  useEffect(() => {
    logoScale.value = withSpring(1, { damping: 15, stiffness: 150 });
    logoOpacity.value = withTiming(1, { duration: 800 });

    descOpacity.value = withDelay(500, withTiming(1, { duration: 600 }));
    buttonOpacity.value = withDelay(1000, withTiming(1, { duration: 600 }));
    mediciOpacity.value = withDelay(1400, withTiming(1, { duration: 600 }));
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const descStyle = useAnimatedStyle(() => ({
    opacity: descOpacity.value,
  }));

  const buttonStyle = useAnimatedStyle(() => ({
    opacity: buttonOpacity.value,
  }));

  const mediciStyle = useAnimatedStyle(() => ({
    opacity: mediciOpacity.value,
  }));

  const handleContinue = () => navigation.navigate("QRScan");

  return (
    <View style={styles.container}>
      {/* Waterfront Logo */}
      <Animated.View style={[styles.logoContainer, logoStyle]}>
        <Image
          source={require("../assets/waterfront-logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </Animated.View>

      {/* Small Description */}
      <Animated.View style={[styles.descriptionContainer, descStyle]}>
        <Text style={styles.description}>
          Seamless parking & secure payments at The Waterfront Mall
        </Text>
      </Animated.View>

      {/* Continue Button */}
      <Animated.View style={[styles.buttonContainer, buttonStyle]}>
        <Pressable style={styles.continueButton} onPress={handleContinue}>
          <Text style={styles.continueButtonText}>Continue</Text>
        </Pressable>
      </Animated.View>

      {/* Medici Logo */}
      <Animated.View style={[styles.bottomContainer, mediciStyle]}>
        <Text style={styles.poweredByText}>Powered by</Text>
        <Image
          source={require("../assets/image.png")}
          style={styles.mediciLogo}
          resizeMode="contain"
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0096D6",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 0,
  },
  logoContainer: {
    marginTop: 0,
    backgroundColor: "#ffffff",
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  logo: {
    width: 250,
    height: 100,
  },
  descriptionContainer: {
    marginTop: 20,
    paddingHorizontal: 30,
  },
  description: {
    fontSize: 16,
    color: "white",
    textAlign: "center",
  },
  buttonContainer: {
    marginTop: 40,
    width: "100%",
  },
  continueButton: {
    backgroundColor: "#E94E1B", // Accent from Waterfront logo
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    elevation: 4,
  },
  continueButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "white",
  },
  bottomContainer: {
    position: "absolute",
    bottom: 40,
    alignItems: "center",
  },
  poweredByText: {
    fontSize: 12,
    color: "white",
    marginBottom: 8,
  },
  mediciLogo: {
    width: 160,
    height: 40,
  },
});

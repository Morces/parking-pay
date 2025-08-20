import React from "react";
import { View, StyleSheet, Image, TouchableOpacity, Text } from "react-native";

function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/waterfront-logo.png")}
        style={styles.centerLogo}
        resizeMode="contain"
      />

      <TouchableOpacity
        style={styles.cta}
        onPress={() => navigation.navigate("QRScan")}
      >
        <Text style={styles.ctaText}>Continue</Text>
      </TouchableOpacity>

      <Image
        source={require("../assets/image.png")}
        style={styles.bottomLogo}
        resizeMode="contain"
      />
    </View>
  );
}

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  centerLogo: {
    width: 240,
    height: 240,
  },
  cta: {
    marginTop: 32,
    backgroundColor: "#0a84ff",
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 2,
  },
  ctaText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
    letterSpacing: 0.3,
  },
  bottomLogo: {
    position: "absolute",
    bottom: 32,
    width: 140,
    height: 40,
  },
});

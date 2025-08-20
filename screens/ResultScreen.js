import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";

export default function ResultScreen({ route, navigation }) {
  const { success } = route.params || { success: false };

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeIn.duration(300)} style={styles.badge}>
        <Text style={[styles.icon, success ? styles.success : styles.failure]}>
          {success ? "✅" : "❌"}
        </Text>
      </Animated.View>

      <Animated.Text entering={FadeInDown.duration(400)} style={styles.title}>
        {success ? "Payment Successful" : "Payment Failed"}
      </Animated.Text>

      <View style={styles.row}>
        {!success && (
          <TouchableOpacity
            style={[styles.cta, styles.secondary]}
            onPress={() => navigation.replace("Payment")}
          >
            <Text style={[styles.ctaText, styles.secondaryText]}>Retry</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={styles.cta}
          onPress={() => navigation.popToTop()}
        >
          <Text style={styles.ctaText}>Go Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  badge: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
    justifyContent: "center",
  },
  icon: { fontSize: 64 },
  success: { color: "#16a34a" },
  failure: { color: "#dc2626" },
  title: { marginTop: 20, fontSize: 20, fontWeight: "800" },
  row: { flexDirection: "row", marginTop: 24, gap: 12 },
  cta: {
    backgroundColor: "#0a84ff",
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 12,
  },
  ctaText: { color: "#fff", fontWeight: "700" },
  secondary: { backgroundColor: "#e5e7eb" },
  secondaryText: { color: "#111827" },
});

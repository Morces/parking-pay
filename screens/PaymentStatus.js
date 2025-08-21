import React, { useState, useEffect } from "react";
import { View, StyleSheet, Text, Pressable } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withRepeat,
  withSequence,
  withDelay,
} from "react-native-reanimated";
import { colors, commonStyles } from "../styles/commonStyles";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";

export default function PaymentStatusScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { amount, ticketNumber, phoneNumber, CheckoutRequestID } =
    route.params || {};

  const [status, setStatus] = useState("loading"); // 'loading' | 'success' | 'failed'
  const [transactionId, setTransactionId] = useState("");

  const [isSuccess, setIsSuccess] = useState(true);

  const loadingRotation = useSharedValue(0);
  const contentOpacity = useSharedValue(0);
  const contentScale = useSharedValue(0.8);
  const iconScale = useSharedValue(0);

  useEffect(() => {
    console.log("PaymentStatusScreen mounted");

    // Start loading animation
    loadingRotation.value = withRepeat(
      withTiming(360, { duration: 1000 }),
      -1,
      false
    );

    simulatePaymentProcess();
  }, []);

  const simulatePaymentProcess = async () => {
    try {
      // Simulate waiting for M-Pesa STK push response
      // await new Promise((resolve) => setTimeout(resolve, 3000));

      // const response = await axios.post(
      //   "https://waterfront.medicisecure.com/stkresponse-query.php",
      //   { CheckoutRequestID }
      // );

      // if (response?.data?.status == 200) {
      //   setIsSuccess(true);
      // } else {
      //   setIsSuccess(false);
      //   setStatus("failed");
      // }

      if (isSuccess) {
        setStatus("success");
        setTransactionId(`TXN${Date.now().toString().slice(-8)}`);
      } else {
        setStatus("failed");
      }

      // Animate content
      contentOpacity.value = withTiming(1, { duration: 600 });
      contentScale.value = withSpring(1, { damping: 12 });
      iconScale.value = withDelay(200, withSpring(1, { damping: 8 }));
    } catch (error) {
      console.error("Payment error:", error);
      setStatus("failed");
    }
  };

  const loadingAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${loadingRotation.value}deg` }],
  }));

  const contentAnimatedStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
    transform: [{ scale: contentScale.value }],
  }));

  const iconAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: iconScale.value }],
  }));

  const handleGoHome = () => {
    console.log("Going home");
    navigation.navigate("Splash");
  };

  const handleRetry = () => {
    console.log("Retrying payment");
    navigation.goBack();
  };

  const renderLoadingState = () => (
    <View style={styles.statusContainer}>
      <Animated.View style={[styles.loadingIcon, loadingAnimatedStyle]}>
        <Ionicons name="sync-outline" size={64} color={colors.primary} />
      </Animated.View>
      <Text style={styles.statusTitle}>Processing Payment</Text>
      <Text style={styles.statusSubtitle}>
        Please check your phone for the M-Pesa prompt and enter your PIN
      </Text>
      <View style={styles.loadingDetails}>
        <Text style={styles.loadingText}>Amount: KSh {amount}</Text>
        <Text style={styles.loadingText}>Phone: {phoneNumber}</Text>
      </View>
    </View>
  );

  const renderSuccessState = () => (
    <Animated.View style={[styles.statusContainer, contentAnimatedStyle]}>
      <Animated.View style={[styles.successIcon, iconAnimatedStyle]}>
        <Ionicons name="checkmark-circle" size={80} color={colors.success} />
      </Animated.View>
      <Text style={[styles.statusTitle, { color: colors.success }]}>
        Payment Successful!
      </Text>
      <Text style={styles.statusSubtitle}>
        Your parking fee has been paid successfully
      </Text>

      <View style={styles.successDetails}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Transaction ID</Text>
          <Text style={styles.detailValue}>{transactionId}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Amount Paid</Text>
          <Text style={styles.detailValue}>KSh {amount}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Ticket Number</Text>
          <Text style={styles.detailValue}>#{ticketNumber}</Text>
        </View>
      </View>

      <Pressable style={styles.homeButton} onPress={handleGoHome}>
        <Ionicons name="home-outline" size={20} color="white" />
        <Text style={styles.homeButtonText}>Go Home</Text>
      </Pressable>
    </Animated.View>
  );

  const renderFailedState = () => (
    <Animated.View style={[styles.statusContainer, contentAnimatedStyle]}>
      <Animated.View style={[styles.errorIcon, iconAnimatedStyle]}>
        <Ionicons name="close-circle" size={80} color={colors.error} />
      </Animated.View>
      <Text style={[styles.statusTitle, { color: colors.error }]}>
        Payment Failed
      </Text>
      <Text style={styles.statusSubtitle}>
        Your payment could not be processed. Please try again.
      </Text>

      <View style={styles.failureReasons}>
        <Text style={styles.reasonTitle}>Possible reasons:</Text>
        <Text style={styles.reasonText}>• Insufficient balance</Text>
        <Text style={styles.reasonText}>• Transaction cancelled</Text>
        <Text style={styles.reasonText}>• Network timeout</Text>
      </View>

      <View style={styles.failureButtons}>
        <Pressable style={styles.retryButton} onPress={handleRetry}>
          <Ionicons name="refresh-outline" size={20} color="white" />
          <Text style={styles.retryButtonText}>Try Again</Text>
        </Pressable>

        <Pressable style={styles.homeButtonSecondary} onPress={handleGoHome}>
          <Text style={styles.homeButtonSecondaryText}>Go Home</Text>
        </Pressable>
      </View>
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Payment Status</Text>
      </View>

      <View style={styles.content}>
        {status === "loading" && renderLoadingState()}
        {status === "success" && renderSuccessState()}
        {status === "failed" && renderFailedState()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.text,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  statusContainer: {
    alignItems: "center",
    width: "100%",
  },
  loadingIcon: {
    marginBottom: 24,
  },
  successIcon: {
    marginBottom: 24,
  },
  errorIcon: {
    marginBottom: 24,
  },
  statusTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.text,
    textAlign: "center",
    marginBottom: 12,
  },
  statusSubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: "center",
    marginBottom: 32,
    lineHeight: 24,
  },
  loadingDetails: {
    backgroundColor: colors.backgroundAlt,
    padding: 20,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
  },
  loadingText: {
    fontSize: 14,
    color: colors.text,
    marginBottom: 4,
  },
  successDetails: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 20,
    width: "100%",
    marginBottom: 32,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: "500",
  },
  detailValue: {
    fontSize: 16,
    color: colors.text,
    fontWeight: "600",
  },
  homeButton: {
    backgroundColor: colors.success,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    width: "100%",
    justifyContent: "center",
    elevation: 4,
  },
  homeButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "white",
  },
  failureReasons: {
    backgroundColor: colors.backgroundAlt,
    padding: 20,
    borderRadius: 12,
    width: "100%",
    marginBottom: 32,
  },
  reasonTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
    marginBottom: 12,
  },
  reasonText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 4,
    lineHeight: 20,
  },
  failureButtons: {
    width: "100%",
    gap: 12,
  },
  retryButton: {
    backgroundColor: colors.error,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    justifyContent: "center",
    elevation: 4,
  },
  retryButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "white",
  },
  homeButtonSecondary: {
    backgroundColor: colors.backgroundAlt,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  homeButtonSecondaryText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
});

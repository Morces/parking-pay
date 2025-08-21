import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  Pressable,
  Alert,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withDelay,
} from "react-native-reanimated";
import { colors, commonStyles } from "../styles/commonStyles";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";

export default function PaymentScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { amount, ticketNumber } = route.params || {};

  const [phoneNumber, setPhoneNumber] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const [CheckoutRequestID, setCheckoutRequestID] = useState("");

  const cardOpacity = useSharedValue(0);
  const cardTranslateY = useSharedValue(30);
  const inputOpacity = useSharedValue(0);
  const buttonOpacity = useSharedValue(0);

  useEffect(() => {
    // Animate elements
    cardOpacity.value = withTiming(1, { duration: 600 });
    cardTranslateY.value = withSpring(0, { damping: 12 });
    inputOpacity.value = withDelay(300, withTiming(1, { duration: 500 }));
    buttonOpacity.value = withDelay(600, withTiming(1, { duration: 500 }));
  }, []);

  const cardAnimatedStyle = useAnimatedStyle(() => ({
    opacity: cardOpacity.value,
    transform: [{ translateY: cardTranslateY.value }],
  }));

  const inputAnimatedStyle = useAnimatedStyle(() => ({
    opacity: inputOpacity.value,
  }));

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    opacity: buttonOpacity.value,
  }));

  const formatPhoneNumber = (text) => {
    const cleaned = text.replace(/\D/g, "");

    if (cleaned.startsWith("0")) {
      return cleaned.slice(0, 10);
    } else if (cleaned.startsWith("254")) {
      return cleaned.slice(0, 12);
    } else if (cleaned.startsWith("7") || cleaned.startsWith("1")) {
      return cleaned.slice(0, 9);
    }

    return cleaned.slice(0, 10);
  };

  const validatePhoneNumber = (phone) => {
    const cleaned = phone.replace(/\D/g, "");

    if (cleaned.startsWith("254") && cleaned.length === 12) return true;
    if (cleaned.startsWith("0") && cleaned.length === 10) return true;
    if (
      (cleaned.startsWith("7") || cleaned.startsWith("1")) &&
      cleaned.length === 9
    )
      return true;

    return false;
  };

  const handlePayNow = async () => {
    if (!validatePhoneNumber(phoneNumber)) {
      Alert.alert(
        "Invalid Phone Number",
        "Please enter a valid Kenyan phone number"
      );
      return;
    }

    setIsProcessing(true);

    try {
      // const response = await axios.post(
      //   "https://waterfront.medicisecure.com/stkpush.php",
      //   {
      //     phone: phoneNumber,
      //     amount: 1,
      //     ticketno: ticketNumber,
      //   }
      // );
        navigation.navigate("PaymentStatus", {
          amount,
          ticketNumber,
          phoneNumber: phoneNumber,
          // CheckoutRequestID: CheckoutRequestID,
        });
      // console.log("Payment response:", response);
      // setCheckoutRequestID(response.data.CheckoutRequestID);
      // if (response?.data?.status == 200) {
      //   navigation.navigate("PaymentStatus", {
      //     amount,
      //     ticketNumber,
      //     phoneNumber: phoneNumber,
      //     CheckoutRequestID: CheckoutRequestID,
      //   });
      // }
    } catch (error) {
      console.error("Payment initiation error:", error);
      Alert.alert("Error", "Failed to initiate payment. Please try again.");
      setIsProcessing(false);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Payment</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        <Animated.View style={[styles.summaryCard, cardAnimatedStyle]}>
          <View style={styles.summaryHeader}>
            <Ionicons name="receipt-outline" size={32} color={colors.primary} />
            <Text style={styles.summaryTitle}>Payment Summary</Text>
          </View>

          <View style={styles.summaryDetails}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Ticket Number</Text>
              <Text style={styles.summaryValue}>#{ticketNumber}</Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Parking Fee</Text>
              <Text style={styles.summaryValue}>KSh {amount}</Text>
            </View>

            <View style={styles.separator} />

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Amount</Text>
              <Text style={styles.totalValue}>KSh {amount}</Text>
            </View>
          </View>
        </Animated.View>

        <Animated.View style={[styles.paymentForm, inputAnimatedStyle]}>
          <Text style={styles.formTitle}>Enter Phone Number</Text>
          <Text style={styles.formSubtitle}>
            You will receive an M-Pesa prompt on this number
          </Text>

          <View style={styles.inputContainer}>
            <Ionicons
              name="call-outline"
              size={20}
              color={colors.textSecondary}
            />
            <TextInput
              style={styles.phoneInput}
              placeholder="0712345678"
              placeholderTextColor={colors.textSecondary}
              value={phoneNumber}
              onChangeText={(text) => setPhoneNumber(formatPhoneNumber(text))}
              keyboardType="phone-pad"
              maxLength={12}
              editable={!isProcessing}
            />
          </View>

          <Text style={styles.inputHint}>
            Enter your M-Pesa registered phone number
          </Text>
        </Animated.View>

        <Animated.View style={[styles.buttonContainer, buttonAnimatedStyle]}>
          <Pressable
            style={[
              styles.payButton,
              (!validatePhoneNumber(phoneNumber) || isProcessing) &&
                styles.payButtonDisabled,
            ]}
            onPress={handlePayNow}
            disabled={!validatePhoneNumber(phoneNumber) || isProcessing}
          >
            {isProcessing ? (
              <>
                <Ionicons name="time-outline" size={20} color="white" />
                <Text style={styles.payButtonText}>Processing...</Text>
              </>
            ) : (
              <>
                <Ionicons name="card-outline" size={20} color="white" />
                <Text style={styles.payButtonText}>Pay Now - KSh {amount}</Text>
              </>
            )}
          </Pressable>
        </Animated.View>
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
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: colors.backgroundAlt,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.text,
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  summaryCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 24,
    marginTop: 20,
    borderWidth: 1,
    borderColor: colors.border,
    elevation: 4,
  },
  summaryHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: colors.text,
    marginLeft: 12,
  },
  summaryDetails: {
    gap: 12,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: "500",
  },
  summaryValue: {
    fontSize: 16,
    color: colors.text,
    fontWeight: "600",
  },
  separator: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 8,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: colors.backgroundAlt,
    padding: 16,
    borderRadius: 8,
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 16,
    color: colors.text,
    fontWeight: "600",
  },
  totalValue: {
    fontSize: 20,
    color: colors.primary,
    fontWeight: "700",
  },
  paymentForm: {
    marginTop: 32,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.text,
    marginBottom: 8,
  },
  formSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  phoneInput: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
    paddingVertical: 12,
    paddingLeft: 12,
  },
  inputHint: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 8,
  },
  buttonContainer: {
    marginTop: 40,
    marginBottom: 40,
  },
  payButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    elevation: 4,
  },
  payButtonDisabled: {
    backgroundColor: colors.textSecondary,
    opacity: 0.6,
  },
  payButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "white",
  },
});

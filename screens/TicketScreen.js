import React, { useEffect, useState } from "react";
import { View, StyleSheet, Text, Pressable, ScrollView } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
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
import calculateDuration from "../utils/calculateDuration";

export default function TicketScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { ticketCode } = route.params || {};

  const [ticketDetails, setTicketDetails] = useState(null);

  const [duration, setDuration] = useState("");

  const [loading, setLoading] = useState(true);

  const cardOpacity = useSharedValue(0);
  const cardTranslateY = useSharedValue(30);
  const buttonOpacity = useSharedValue(0);
  const buttonScale = useSharedValue(0.9);

  useEffect(() => {
    fetchTicketDetails();
  }, [ticketCode]);

  const fetchTicketDetails = async () => {
    try {
      const response = await axios.get(
        `https://waterfront.medicisecure.com/get-ticketdetails.php?ticketid=${ticketCode}`
      );

      setTicketDetails(response.data);
      console.log("Ticket Data", response.data);

      if (response.data.entrytime) {
        console.log("Entry time from API:", response.data.entrytime);
        console.log("Entry time type:", typeof response.data.entrytime);
        const duration = calculateDuration(
          response?.data?.entrytime?.toString()
        );
        setDuration(duration);
        console.log("Calculated Duration:", duration);
      }

      setLoading(false);

      // Animate elements
      cardOpacity.value = withTiming(1, { duration: 600 });
      cardTranslateY.value = withSpring(0, { damping: 12 });
      buttonOpacity.value = withDelay(400, withTiming(1, { duration: 500 }));
      buttonScale.value = withDelay(400, withSpring(1, { damping: 10 }));
    } catch (error) {
      console.error("Error fetching ticket details:", error);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  const cardAnimatedStyle = useAnimatedStyle(() => ({
    opacity: cardOpacity.value,
    transform: [{ translateY: cardTranslateY.value }],
  }));

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    opacity: buttonOpacity.value,
    transform: [{ scale: buttonScale.value }],
  }));

  const handleProceedToPay = () => {
    console.log("Proceeding to payment");
    navigation.navigate("Payment", {
      amount: ticketDetails?.totalamount?.toString() || "0",
      ticketNumber: ticketCode || "",
    });
  };

  if (loading) {
    return (
      <View style={commonStyles.centerContainer}>
        <Ionicons name="time-outline" size={64} color={colors.primary} />
        <Text style={commonStyles.title}>Loading Ticket Details</Text>
        <Text style={commonStyles.textSecondary}>Please wait...</Text>
      </View>
    );
  }

  if (!ticketDetails) {
    return (
      <View style={commonStyles.centerContainer}>
        <Ionicons name="alert-circle-outline" size={64} color={colors.error} />
        <Text style={commonStyles.title}>Ticket Not Found</Text>
        <Text style={commonStyles.text}>
          Unable to retrieve ticket details. Please try scanning again.
        </Text>
        <Pressable
          style={styles.retryButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.retryButtonText}>Scan Again</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Ticket Details</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Animated.View style={[styles.ticketCard, cardAnimatedStyle]}>
          <View style={styles.ticketHeader}>
            <Ionicons name="car-outline" size={32} color={colors.primary} />
            <Text style={styles.ticketNumber}>#{ticketCode}</Text>
          </View>

          <View style={styles.detailsContainer}>
            {/* <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Location</Text>
              <Text style={styles.detailValue}>{ticketDetails.location}</Text>
            </View> */}

            {/* <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Vehicle Number</Text>
              <Text style={styles.detailValue}>
                {ticketDetails.vehicleNumber}
              </Text>
            </View> */}

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Entry Time</Text>
              <Text style={styles.detailValue}>{ticketDetails.entrytime}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Duration</Text>
              <Text style={styles.detailValue}>{duration}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Payment Status</Text>
              <Text style={styles.detailValue}>
                {ticketDetails?.paidstatus === "0" ? "Unpaid" : "Paid"}
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Parking Fees</Text>
              <Text
                style={styles.detailValue}
              >{`KES ${ticketDetails.amount}`}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Convenience Fee</Text>
              <Text
                style={styles.detailValue}
              >{`KES ${ticketDetails.conviniencefee}`}</Text>
            </View>

            <View style={styles.separator} />

            <View style={styles.amountRow}>
              <Text style={styles.amountLabel}>Total Amount</Text>
              <Text style={styles.amountValue}>
                KES {ticketDetails.totalamount}
              </Text>
            </View>
          </View>
        </Animated.View>

        <Animated.View style={[styles.buttonContainer, buttonAnimatedStyle]}>
          <Pressable style={styles.payButton} onPress={handleProceedToPay}>
            <Text style={styles.payButtonText}>Proceed to Pay</Text>
            <Ionicons name="arrow-forward" size={20} color="white" />
          </Pressable>
        </Animated.View>
      </ScrollView>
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
  ticketCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 24,
    marginTop: 20,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  ticketHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  ticketNumber: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.text,
    marginLeft: 12,
  },
  detailsContainer: {
    gap: 16,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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
    textAlign: "right",
    flex: 1,
    marginLeft: 16,
  },
  separator: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 8,
  },
  amountRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: colors.backgroundAlt,
    padding: 16,
    borderRadius: 8,
  },
  amountLabel: {
    fontSize: 16,
    color: colors.text,
    fontWeight: "600",
  },
  amountValue: {
    fontSize: 24,
    color: colors.primary,
    fontWeight: "700",
  },
  buttonContainer: {
    marginTop: 32,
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
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  payButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "white",
  },
  retryButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 16,
  },
  retryButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});

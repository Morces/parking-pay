import React, { useState, useEffect } from "react";
import { View, StyleSheet, Text, Pressable } from "react-native";
import { CameraView, Camera } from "expo-camera";
import { useNavigation } from "@react-navigation/native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
} from "react-native-reanimated";
import { colors, commonStyles } from "../styles/commonStyles";
import { Ionicons } from "@expo/vector-icons";

export default function QRScannerScreen() {
  const navigation = useNavigation();
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);
  const scanLinePosition = useSharedValue(0);

  useEffect(() => {
    getCameraPermissions();

    // Animate scan line
    scanLinePosition.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 2000 }),
        withTiming(0, { duration: 2000 })
      ),
      -1,
      false
    );
  }, []);

  const getCameraPermissions = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    setHasPermission(status === "granted");
  };

  const handleBarcodeScanned = ({ type, data }) => {
    console.log("QR Code scanned:", { type, data });
    setScanned(true);

    // Navigate to Ticket screen and pass ticketCode param
    setTimeout(() => {
      setScanned(false);
      navigation.navigate("Ticket", { ticketCode: data });
    }, 500);
  };

  const handleGoBack = () => {
    navigation.navigate("Splash");
  };

  const scanLineAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: scanLinePosition.value * 200 }],
  }));

  if (hasPermission === null) {
    return (
      <View style={commonStyles.centerContainer}>
        <Text style={commonStyles.text}>Requesting camera permission...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={commonStyles.centerContainer}>
        <Ionicons
          name="camera-outline"
          size={64}
          color={colors.textSecondary}
        />
        <Text style={commonStyles.title}>Camera Access Required</Text>
        <Text style={commonStyles.text}>
          Please enable camera access to scan QR codes for parking tickets.
        </Text>
        <Pressable
          style={styles.permissionButton}
          onPress={getCameraPermissions}
        >
          <Text style={styles.permissionButtonText}>Grant Permission</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={handleGoBack}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Scan QR Code</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Camera Scanner */}
      <View style={styles.scannerContainer}>
        <CameraView
          style={styles.scanner}
          facing="back"
          onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
          barcodeScannerSettings={{
            barcodeTypes: ["qr", "pdf417"],
          }}
        />

        <View style={styles.overlay}>
          <View style={styles.scanArea}>
            <Animated.View style={[styles.scanLine, scanLineAnimatedStyle]} />
          </View>
        </View>
      </View>

      {/* Instructions */}
      <View style={styles.instructions}>
        <Text style={commonStyles.subtitle}>
          Position QR code within the frame
        </Text>
        <Text style={commonStyles.textSecondary}>
          Point your camera at the QR code on your parking ticket
        </Text>
      </View>

      {/* Scanned State */}
      {scanned && (
        <View style={styles.scannedContainer}>
          <Text style={styles.scannedText}>
            QR Code detected! Processing...
          </Text>
        </View>
      )}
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
  scannerContainer: {
    flex: 1,
    position: "relative",
  },
  scanner: {
    flex: 1,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  scanArea: {
    width: 250,
    height: 250,
    borderWidth: 2,
    borderColor: colors.primary,
    borderRadius: 12,
    position: "relative",
    backgroundColor: "transparent",
  },
  scanLine: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: colors.primary,
    borderRadius: 1,
  },
  instructions: {
    padding: 20,
    alignItems: "center",
  },
  permissionButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 16,
  },
  permissionButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  scannedContainer: {
    backgroundColor: colors.success,
    padding: 16,
    margin: 20,
    borderRadius: 8,
    alignItems: "center",
  },
  scannedText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});

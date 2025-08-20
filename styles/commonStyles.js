import { StyleSheet, ViewStyle, TextStyle } from "react-native";

export const colors = {
  primary: "#2563eb", // Blue
  secondary: "#1d4ed8", // Darker Blue
  accent: "#3b82f6", // Light Blue
  background: "#ffffff", // White background for light theme
  backgroundAlt: "#f8fafc", // Light grey background
  text: "#1f2937", // Dark text for light theme
  textSecondary: "#6b7280", // Grey text
  success: "#10b981", // Green
  error: "#ef4444", // Red
  warning: "#f59e0b", // Orange
  card: "#ffffff", // White card background
  border: "#e5e7eb", // Light border
  shadow: "rgba(0, 0, 0, 0.1)",
};

export const buttonStyles = StyleSheet.create({
  primary: {
    backgroundColor: colors.primary,
    alignSelf: "center",
    width: "100%",
  },
  secondary: {
    backgroundColor: colors.backgroundAlt,
    borderWidth: 1,
    borderColor: colors.border,
    alignSelf: "center",
    width: "100%",
  },
  success: {
    backgroundColor: colors.success,
    alignSelf: "center",
    width: "100%",
  },
  error: {
    backgroundColor: colors.error,
    alignSelf: "center",
    width: "100%",
  },
});

export const commonStyles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.backgroundAlt,
    width: "100%",
    height: "100%",
    paddingVertical: 0,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
    width: "100%",
    height: "100%",
    paddingVertical: 0,
  },
  centerContainer: {
    flex: 1,
    backgroundColor: colors.background,
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 0,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    maxWidth: 800,
    width: "100%",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    color: colors.text,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: "600",
    textAlign: "center",
    color: colors.text,
    marginBottom: 8,
  },
  text: {
    fontSize: 16,
    fontWeight: "400",
    color: colors.text,
    marginBottom: 8,
    lineHeight: 24,
    textAlign: "center",
  },
  textSecondary: {
    fontSize: 14,
    fontWeight: "400",
    color: colors.textSecondary,
    marginBottom: 8,
    lineHeight: 20,
    textAlign: "center",
  },
  section: {
    width: "100%",
    alignItems: "center",
    paddingHorizontal: 20,
    marginVertical: 16,
  },
  buttonContainer: {
    width: "100%",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 24,
  },
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 20,
    marginVertical: 8,
    width: "100%",
    boxShadow: `0px 2px 8px ${colors.shadow}`,
    elevation: 3,
  },
  input: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    color: colors.text,
    width: "100%",
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    marginBottom: 8,
  },
  icon: {
    width: 60,
    height: 60,
    tintColor: colors.primary,
  },
});

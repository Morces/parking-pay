function calculateDuration(entryTimeStr) {
  console.log("Input entry time string:", entryTimeStr);

  // Parse entry time
  const entryTime = new Date(entryTimeStr);
  console.log("Parsed entry time:", entryTime);

  // Check if entry time is valid
  if (isNaN(entryTime.getTime())) {
    console.error("Invalid date:", entryTimeStr);
    return "Invalid time";
  }

  // Current time
  const now = new Date();

  // Difference in milliseconds
  const diffMs = now - entryTime;

  // Convert to minutes
  const diffMinutes = Math.floor(diffMs / 60000);

  if (diffMinutes < 60) {
    return `${diffMinutes} min`;
  } else {
    const diffHours = (diffMinutes / 60).toFixed(1);
    return `${diffHours} hrs`;
  }
}
export default calculateDuration;

console.log(calculateDuration("19 Aug 2025 11:22 AM"));

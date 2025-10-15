import dayjs from "dayjs";

// Helper function to format dates consistently
const formatDateForAPI = (date, defaultDate = null) => {
  if (!date && defaultDate) {
    return defaultDate;
  }

  // If date is already a string in YYYYMMDD format, return it
  if (typeof date === "string" && /^\d{8}$/.test(date)) {
    return date;
  }

  // Convert to dayjs object and format
  const dayjsDate = dayjs(date);
  if (!dayjsDate.isValid() && defaultDate) {
    return defaultDate;
  }

  return dayjsDate.format("YYYYMMDD");
};

export default formatDateForAPI;

// Dummy data for the calendar application
export const calendarData = {
  "01-09-2025": [
    {"user_1": 15},
    {"user_2": 23},
    {"user_3": 18},
    {"user_4": 31},
    {"user_5": 12}
  ],
  "02-09-2025": [
    {"user_1": 28},
    {"user_2": 19},
    {"user_3": 35},
    {"user_4": 22},
    {"user_5": 41}
  ],
  "03-09-2025": [
    {"user_1": 33},
    {"user_2": 27},
    {"user_3": 19},
    {"user_4": 45},
    {"user_5": 38}
  ],
  "05-09-2025": [
    {"user_1": 21},
    {"user_2": 34},
    {"user_3": 29},
    {"user_4": 17},
    {"user_5": 26}
  ],
  "08-09-2025": [
    {"user_1": 42},
    {"user_2": 31},
    {"user_3": 25},
    {"user_4": 38},
    {"user_5": 33}
  ],
  "10-09-2025": [
    {"user_1": 19},
    {"user_2": 45},
    {"user_3": 32},
    {"user_4": 28},
    {"user_5": 37}
  ],
  "12-09-2025": [
    {"user_1": 36},
    {"user_2": 22},
    {"user_3": 41},
    {"user_4": 29},
    {"user_5": 34}
  ],
  "15-09-2025": [
    {"user_1": 24},
    {"user_2": 39},
    {"user_3": 31},
    {"user_4": 26},
    {"user_5": 43}
  ],
  "18-09-2025": [
    {"user_1": 47},
    {"user_2": 33},
    {"user_3": 28},
    {"user_4": 35},
    {"user_5": 21}
  ],
  "20-09-2025": [
    {"user_1": 29},
    {"user_2": 41},
    {"user_3": 36},
    {"user_4": 23},
    {"user_5": 38}
  ],
  "22-09-2025": [
    {"user_1": 35},
    {"user_2": 27},
    {"user_3": 44},
    {"user_4": 31},
    {"user_5": 29}
  ],
  "25-09-2025": [
    {"user_1": 18},
    {"user_2": 36},
    {"user_3": 23},
    {"user_4": 42},
    {"user_5": 35}
  ],
  "28-09-2025": [
    {"user_1": 41},
    {"user_2": 29},
    {"user_3": 37},
    {"user_4": 25},
    {"user_5": 33}
  ],
  "30-09-2025": [
    {"user_1": 32},
    {"user_2": 44},
    {"user_3": 26},
    {"user_4": 39},
    {"user_5": 28}
  ]
};

// Helper function to format date for comparison
export const formatDateForComparison = (date) => {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};

// Helper function to check if a date has data
export const hasDataForDate = (date) => {
  const formattedDate = formatDateForComparison(date);
  return calendarData.hasOwnProperty(formattedDate);
};

// Helper function to get data for a specific date
export const getDataForDate = (date) => {
  const formattedDate = formatDateForComparison(date);
  return calendarData[formattedDate] || null;
};

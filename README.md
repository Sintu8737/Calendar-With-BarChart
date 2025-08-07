# React Calendar Analytics

A modern React application that integrates React Big Calendar with interactive bar graph visualizations. This application allows users to view calendar data across different time periods and interact with specific dates to see detailed analytics through beautiful bar charts.

## 🚀 Features

- **Interactive Calendar**: Full-featured calendar with month, week, and day views
- **Data Visualization**: Click on any highlighted date to view bar graphs of the data
- **Responsive Design**: Built with Tailwind CSS for a modern, responsive UI
- **Smart Alerts**: Shows warning messages when no data is available for selected dates
- **Cross-Platform**: Runs smoothly on Windows, macOS, and Linux
- **Sample Data**: Includes dummy JSON data for demonstration purposes

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **React Big Calendar** - Full-featured calendar component
- **Chart.js & React-ChartJS-2** - Beautiful and interactive charts
- **Tailwind CSS** - Utility-first CSS framework
- **Moment.js** - Date manipulation and formatting
- **JavaScript ES6+** - Modern JavaScript features

## 📦 Installation

1. **Clone or download the project**
   ```bash
   cd CalendarApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

## 🎯 Usage

1. **Calendar Navigation**: Use the calendar controls to switch between month, week, and day views
2. **View Data**: Dates with available data are highlighted on the calendar
3. **Interactive Charts**: Click on any highlighted date to see a popup with a bar graph
4. **No Data Handling**: If you click on a date without data, you'll see a friendly warning message

## 📊 Data Structure

The application uses the following data format:

```json
{
  "01-09-2025": [
    {"user_1": 1},
    {"user_2": 2},
    {"user_3": 3},
    {"user_4": 4}
  ],
  "02-09-2025": [
    {"user_1": 1},
    {"user_2": 2},
    {"user_3": 3},
    {"user_4": 4}
  ]
}
```

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## 🌐 Cross-Platform Compatibility

This application is built using standard web technologies and has been tested to work on:
- **Windows** (Chrome, Firefox, Edge)
- **macOS** (Safari, Chrome, Firefox)
- **Linux** (Chrome, Firefox)

## 📱 Responsive Design

The application is fully responsive and works well on:
- Desktop computers
- Tablets
- Mobile devices

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

If you encounter any issues or have questions, please feel free to open an issue in the repository.

---

**Happy Coding!** 🎉

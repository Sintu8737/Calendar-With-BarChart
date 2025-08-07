import React from 'react';
import CalendarComponent from './components/CalendarComponent';
import './App.css';

function App() {
  return (
    <div className="App min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-gray-900">
                  📅 Calendar Analytics
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">
                Click on highlighted dates to view analytics
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="mb-4">
            <h2 className="text-lg font-medium text-gray-900 mb-2">
              Interactive Calendar with Data Visualization
            </h2>
            <p className="text-sm text-gray-600">
              Navigate through the calendar to find dates with available data (highlighted in blue). 
              Click on any highlighted date to view detailed analytics in a bar chart format.
            </p>
          </div>
          
          {/* Calendar Component */}
          <div className="h-[700px]">
            <CalendarComponent />
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">
                How to use:
              </h3>
              <div className="mt-2 text-sm text-blue-700">
                <ul className="list-disc list-inside space-y-1">
                  <li>Use the calendar navigation to switch between month, week, and day views</li>
                  <li>Dates with available data are highlighted with a blue border</li>
                  <li>Click on any highlighted date to view a detailed bar chart</li>
                  <li>Click on empty dates to see a "No data found" message</li>
                  <li>The modal shows both the chart and raw JSON data</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            Built with React, React Big Calendar, Chart.js, and Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

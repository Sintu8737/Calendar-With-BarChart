import React, { useState, useCallback } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { calendarData, formatDateForComparison, hasDataForDate, getDataForDate } from '../data/dummyData';
import Modal from './Modal';
import BarChart from './BarChart';
import Alert from './Alert';

const localizer = momentLocalizer(moment);

const CalendarComponent = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  // Create events for dates that have data
  const events = Object.keys(calendarData).map(dateStr => {
    const [day, month, year] = dateStr.split('-');
    const date = new Date(year, month - 1, day);
    
    return {
      id: dateStr,
      title: 'Data Available',
      start: date,
      end: date,
      allDay: true,
      resource: calendarData[dateStr]
    };
  });

  // Handle date selection
  const handleSelectSlot = useCallback(({ start }) => {
    const dateData = getDataForDate(start);
    const formattedDate = formatDateForComparison(start);
    
    if (dateData) {
      setSelectedDate(formattedDate);
      setIsModalOpen(true);
      setShowAlert(false);
    } else {
      setAlertMessage('No data found for the selected date.');
      setShowAlert(true);
      // Auto-hide alert after 3 seconds
      setTimeout(() => setShowAlert(false), 3000);
    }
  }, []);

  // Handle event selection (when clicking on highlighted dates)
  const handleSelectEvent = useCallback((event) => {
    setSelectedDate(event.id);
    setIsModalOpen(true);
    setShowAlert(false);
  }, []);

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedDate(null);
  };

  // Close alert
  const closeAlert = () => {
    setShowAlert(false);
  };

  // Custom event style
  const eventStyleGetter = (event) => {
    return {
      style: {
        backgroundColor: '#3b82f6',
        borderRadius: '4px',
        opacity: 0.8,
        color: 'white',
        border: '0px',
        display: 'block',
        fontSize: '12px',
        fontWeight: 'bold'
      }
    };
  };

  // Custom day cell wrapper to highlight dates with data
  const dayPropGetter = (date) => {
    if (hasDataForDate(date)) {
      return {
        className: 'has-data',
        style: {
          backgroundColor: '#eff6ff',
          border: '2px solid #3b82f6',
        }
      };
    }
    return {};
  };

  return (
    <div className="w-full h-full">
      {/* Alert */}
      {showAlert && (
        <div className="fixed top-4 right-4 z-50 max-w-md">
          <Alert 
            message={alertMessage} 
            type="warning" 
            onClose={closeAlert}
          />
        </div>
      )}

      {/* Calendar */}
      <div className="h-full">
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: '100%', minHeight: '600px' }}
          onSelectSlot={handleSelectSlot}
          onSelectEvent={handleSelectEvent}
          selectable={true}
          eventPropGetter={eventStyleGetter}
          dayPropGetter={dayPropGetter}
          views={['month', 'week', 'day']}
          defaultView="month"
          popup={true}
          showMultiDayTimes={true}
          step={60}
          showAllEvents={true}
          className="bg-white rounded-lg shadow-sm border border-gray-200"
        />
      </div>

      {/* Modal for Bar Chart */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={closeModal}
        title={`Analytics for ${selectedDate}`}
      >
        {selectedDate && (
          <div className="space-y-4">
            <div className="text-center">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                User Activity Data
              </h3>
              <p className="text-sm text-gray-600">
                Showing data visualization for {selectedDate}
              </p>
            </div>
            <BarChart 
              data={getDataForDate(new Date(selectedDate.split('-').reverse().join('-')))} 
              selectedDate={selectedDate}
            />
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Raw Data:</h4>
              <pre className="text-sm text-gray-600 overflow-x-auto">
                {JSON.stringify(getDataForDate(new Date(selectedDate.split('-').reverse().join('-'))), null, 2)}
              </pre>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CalendarComponent;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiClock, FiMapPin, FiCalendar, FiUsers, FiVideo, FiCoffee, FiTarget } from 'react-icons/fi';
import { getMockData, formatTime, formatDate, sortByTime } from '../utils/helpers';
import dayjs from 'dayjs';

const Calendar = ({ selectedRole }) => {
  const [viewMode, setViewMode] = useState('daily');
  const mockData = getMockData();
  
  const sortedEvents = sortByTime(mockData.calendar);
  const today = dayjs();
  
  const todaysEvents = sortedEvents.filter(event => 
    dayjs(event.time).isSame(today, 'day')
  );
  
  const thisWeeksEvents = sortedEvents.filter(event => 
    dayjs(event.time).isSame(today, 'week')
  );

  const eventsToShow = viewMode === 'daily' ? todaysEvents : thisWeeksEvents;

  // Get event type styling
  const getEventTypeColor = (type) => {
    switch (type) {
      case 'meeting':
        return 'bg-blue-100 text-blue-800';
      case 'presentation':
        return 'bg-green-100 text-green-800';
      case 'planning':
        return 'bg-purple-100 text-purple-800';
      case '1-on-1':
        return 'bg-orange-100 text-orange-800';
      case 'strategy':
        return 'bg-indigo-100 text-indigo-800';
      case 'review':
        return 'bg-yellow-100 text-yellow-800';
      case 'social':
        return 'bg-pink-100 text-pink-800';
      case 'all-hands':
        return 'bg-red-100 text-red-800';
      case 'client-call':
        return 'bg-teal-100 text-teal-800';
      case 'vendor':
        return 'bg-gray-100 text-gray-800';
      case 'retrospective':
        return 'bg-cyan-100 text-cyan-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  // Get event type icon
  const getEventTypeIcon = (type) => {
    switch (type) {
      case 'meeting':
        return FiUsers;
      case 'presentation':
        return FiTarget;
      case 'social':
        return FiCoffee;
      case 'client-call':
        return FiVideo;
      default:
        return FiCalendar;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Link 
                to="/dashboard" 
                className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <FiArrowLeft className="text-xl" />
              </Link>
              <h1 className="text-2xl font-bold text-slate-800">Calendar</h1>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('daily')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  viewMode === 'daily'
                    ? 'bg-purple-500 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                Daily
              </button>
              <button
                onClick={() => setViewMode('weekly')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  viewMode === 'weekly'
                    ? 'bg-purple-500 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                Weekly
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Calendar Header */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <FiCalendar className="text-purple-500 text-xl" />
            <h2 className="text-xl font-semibold text-slate-800">
              {viewMode === 'daily' ? "Today's Schedule" : "This Week's Schedule"}
            </h2>
          </div>
          <p className="text-slate-600">
            {viewMode === 'daily' 
              ? `${formatDate(today)} • ${eventsToShow.length} event${eventsToShow.length !== 1 ? 's' : ''}`
              : `Week of ${formatDate(today.startOf('week'))} • ${eventsToShow.length} event${eventsToShow.length !== 1 ? 's' : ''}`
            }
          </p>
        </div>

        {/* Events List */}
        <div className="space-y-4">
          {eventsToShow.length > 0 ? (
            eventsToShow.map((event) => {
              const EventIcon = getEventTypeIcon(event.type || 'meeting');
              return (
                <div key={event.id} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow border-l-4 border-purple-400">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <EventIcon className="text-purple-500 text-lg" />
                        <h3 className="text-lg font-semibold text-slate-800">
                          {event.title}
                        </h3>
                        {event.type && (
                          <span className={`inline-block text-xs px-2 py-1 rounded-full font-medium ${getEventTypeColor(event.type)}`}>
                            {event.type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                          </span>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-600 mb-3">
                        <div className="flex items-center space-x-1">
                          <FiClock className="text-sm" />
                          <span className="text-sm">
                            {formatTime(event.time)} ({event.duration})
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <FiMapPin className="text-sm" />
                          <span className="text-sm">{event.location}</span>
                        </div>
                      </div>
                      
                      {/* Attendees */}
                      {event.attendees && event.attendees.length > 0 && (
                        <div className="mb-3">
                          <div className="flex items-center space-x-1 mb-2">
                            <FiUsers className="text-sm text-slate-500" />
                            <span className="text-sm text-slate-500 font-medium">
                              Attendees ({event.attendees.length})
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {event.attendees.slice(0, 3).map((attendee, index) => (
                              <span key={index} className="inline-block bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded">
                                {attendee}
                              </span>
                            ))}
                            {event.attendees.length > 3 && (
                              <span className="inline-block bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded">
                                +{event.attendees.length - 3} more
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <div className="text-right ml-4">
                      <p className="text-sm text-slate-500 mb-1">
                        {formatDate(event.time)}
                      </p>
                      <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                        Confirmed
                      </span>
                    </div>
                  </div>
                  
                  {/* Event Actions */}
                  <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                    <div className="flex space-x-2">
                      <button className="bg-slate-100 text-slate-700 px-3 py-1 rounded text-sm hover:bg-slate-200 transition-colors">
                        Edit
                      </button>
                      <button className="bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm hover:bg-blue-200 transition-colors">
                        Join
                      </button>
                      <button className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded text-sm hover:bg-yellow-200 transition-colors">
                        Reschedule
                      </button>
                    </div>
                    <button className="text-slate-400 hover:text-red-500 text-sm transition-colors">
                      Cancel
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-white rounded-xl shadow-sm p-8 text-center">
              <FiCalendar className="text-slate-300 text-4xl mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-500 mb-2">
                No events scheduled
              </h3>
              <p className="text-slate-400">
                {viewMode === 'daily' 
                  ? "You don't have any events scheduled for today."
                  : "You don't have any events scheduled for this week."
                }
              </p>
            </div>
          )}
        </div>

        {/* Quick Add Button */}
        <div className="fixed bottom-8 right-8">
          <button className="bg-purple-500 text-white p-4 rounded-full shadow-lg hover:bg-purple-600 transition-colors">
            <FiCalendar className="text-xl" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Calendar;

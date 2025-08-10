import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiBell, 
  FiFolder, 
  FiCheckCircle, 
  FiCalendar, 
  FiClock,
  FiMapPin,
  FiArrowRight,
  FiSettings,
  FiLogOut,
  FiMessageCircle
} from 'react-icons/fi';
import { getMockData, getTodayString, formatTime, formatRelativeTime, sortByTime, isToday } from '../utils/helpers';
import SchedulingModal from '../components/SchedulingModal';
import { getSourceIcon, getSourceColor } from '../components/WorkspaceIcons';

const Dashboard = ({ selectedRole }) => {
  const [isSchedulingModalOpen, setIsSchedulingModalOpen] = useState(false);
  const [selectedApproval, setSelectedApproval] = useState(null);
  const mockData = getMockData();

  const handleApprovalClick = (approval) => {
    setSelectedApproval(approval);
    setIsSchedulingModalOpen(true);
  };

  const todaysEvents = mockData.calendar.filter(event => isToday(event.time));
  const sortedEvents = sortByTime(todaysEvents);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-slate-800">White Collar</h1>
              <span className="text-sm text-slate-500">|</span>
              <div>
                <h2 className="text-lg font-semibold text-slate-700">{mockData.user.name}</h2>
                <p className="text-sm text-slate-500 capitalize">{selectedRole}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <p className="text-sm text-slate-600">{getTodayString()}</p>
              <Link 
                to="/chat" 
                className="flex items-center space-x-2 bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                <FiMessageCircle className="text-sm" />
                <span className="text-sm font-medium">AI Assistant</span>
              </Link>
              <Link 
                to="/calendar" 
                className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <FiCalendar className="text-xl" />
              </Link>
              <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                <FiSettings className="text-xl" />
              </button>
              <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                <FiLogOut className="text-xl" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Important Updates */}
            <section className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center space-x-2 mb-4">
                <FiBell className="text-blue-500 text-xl" />
                <h3 className="text-lg font-semibold text-slate-800">Important Updates</h3>
                <div className="flex-1"></div>
                <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                  AI-Powered Aggregation
                </span>
              </div>
              <div className="space-y-3">
                {mockData.importantUpdates.map((update) => (
                  <div key={update.id} className="border border-slate-200 rounded-lg p-4 hover:border-slate-300 transition-colors">
                    <div className="flex items-start space-x-3">
                      {/* App Icon */}
                      <div className={`${getSourceColor(update.source)} flex-shrink-0 mt-0.5`}>
                        {getSourceIcon(update.source, "w-5 h-5")}
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-medium text-slate-800">{update.title}</h4>
                          <span className="text-xs text-slate-500 capitalize">
                            via {update.source}
                          </span>
                        </div>
                        <p className="text-slate-600 text-sm mb-2">{update.description}</p>
                        
                        {/* Source info */}
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-slate-500">
                            {update.sourceChannel}
                          </span>
                          <span className="text-xs text-slate-400">
                            {formatRelativeTime(update.timestamp)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Connected Apps Footer */}
              <div className="mt-6 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">Connected Workspace Apps:</span>
                  <div className="flex items-center space-x-2">
                    {['slack', 'jira', 'whatsapp', 'outlook', 'figma'].map((app) => (
                      <div key={app} className={`${getSourceColor(app)} opacity-60`}>
                        {getSourceIcon(app, "w-4 h-4")}
                      </div>
                    ))}
                    <span className="text-xs text-slate-400 ml-2">+3 more</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Recent Projects */}
            <section className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <FiFolder className="text-green-500 text-xl" />
                  <h3 className="text-lg font-semibold text-slate-800">Recent Project Status</h3>
                </div>
                <Link 
                  to="/projects" 
                  className="text-green-500 hover:text-green-600 transition-colors"
                >
                  <FiArrowRight className="text-lg" />
                </Link>
              </div>
              <div className="space-y-4">
                {mockData.recentProjects.map((project) => (
                  <Link key={project.id} to="/projects" className="block">
                    <div className="border border-slate-200 rounded-lg p-4 hover:border-slate-300 hover:shadow-sm transition-all cursor-pointer">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="font-medium text-slate-800 hover:text-green-600 transition-colors">{project.name}</h4>
                        <span className="text-sm text-slate-500">{project.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2 mb-3">
                        <div 
                          className="bg-green-500 h-2 rounded-full transition-all duration-300" 
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between items-center">
                        <p className="text-slate-400 text-xs">
                          Last updated {formatRelativeTime(project.lastUpdated)}
                        </p>
                        <span className="text-xs text-green-500 opacity-0 group-hover:opacity-100 transition-opacity">
                          Click to view details →
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              
              <div className="mt-4 pt-4 border-t border-slate-100">
                <Link 
                  to="/projects" 
                  className="text-green-500 hover:text-green-600 text-sm font-medium transition-colors flex items-center space-x-1"
                >
                  <span>View All Projects</span>
                  <FiArrowRight className="text-sm" />
                </Link>
              </div>
            </section>

            {/* Pending Approvals */}
            <section className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center space-x-2 mb-4">
                <FiCheckCircle className="text-orange-500 text-xl" />
                <h3 className="text-lg font-semibold text-slate-800">Pending Approvals</h3>
              </div>
              <div className="space-y-3">
                {mockData.pendingApprovals.map((approval) => (
                  <div key={approval.id} className="border border-slate-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className="inline-block bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full mb-2">
                          {approval.requestType}
                        </span>
                        <p className="text-slate-700">{approval.description}</p>
                        {approval.proposedTime && (
                          <p className="text-slate-500 text-sm mt-1">
                            Proposed time: {formatTime(approval.proposedTime)}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex space-x-2 mt-3">
                      <button 
                        onClick={() => handleApprovalClick(approval)}
                        className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600 transition-colors"
                      >
                        Approve
                      </button>
                      <button 
                        onClick={() => handleApprovalClick(approval)}
                        className="bg-slate-500 text-white px-3 py-1 rounded text-sm hover:bg-slate-600 transition-colors"
                      >
                        Suggest New Time
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column - Today's Calendar */}
          <div className="space-y-6">
            <section className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <FiCalendar className="text-purple-500 text-xl" />
                  <h3 className="text-lg font-semibold text-slate-800">Today's Calendar</h3>
                </div>
                <Link 
                  to="/calendar" 
                  className="text-purple-500 hover:text-purple-600 transition-colors"
                >
                  <FiArrowRight className="text-lg" />
                </Link>
              </div>
              <div className="space-y-3">
                {sortedEvents.length > 0 ? (
                  sortedEvents.map((event) => (
                    <div key={event.id} className="border-l-4 border-purple-400 pl-4 py-3">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-medium text-slate-800">{event.title}</h4>
                        <span className="text-xs text-slate-500">{event.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-slate-600 text-sm">
                        <FiClock className="text-xs" />
                        <span>{formatTime(event.time)}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-slate-600 text-sm mt-1">
                        <FiMapPin className="text-xs" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-slate-500 text-center py-4">No events scheduled for today</p>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Scheduling Modal */}
      {isSchedulingModalOpen && (
        <SchedulingModal 
          approval={selectedApproval}
          onClose={() => {
            setIsSchedulingModalOpen(false);
            setSelectedApproval(null);
          }}
        />
      )}
    </div>
  );
};

export default Dashboard;

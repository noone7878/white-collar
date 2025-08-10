import React, { useState } from 'react';
import { FiCalendar, FiUsers, FiDollarSign, FiPlus, FiStar } from 'react-icons/fi';
import { formatDate } from '../utils/helpers';
import ProgressBar from './ProgressBar';
import TransactionsTable from './TransactionsTable';
import AssignTaskModal from './AssignTaskModal';

const ProjectCard = ({ project, currentUserRole }) => {
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  
  // Check if current user is the project manager
  const isProjectManager = project.team.some(
    member => member.role === 'Project Manager' && currentUserRole === 'manager'
  );

  // Get status styling
  const getStatusStyling = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'On Hold':
        return 'bg-orange-100 text-orange-800';
      case 'Completed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Get user initials
  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
      {/* Project Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="text-xl font-bold text-slate-800">{project.name}</h3>
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusStyling(project.status)}`}>
              {project.status}
            </span>
          </div>
          
          <div className="flex items-center space-x-6 text-sm text-slate-500 mb-3">
            <div className="flex items-center space-x-1">
              <FiCalendar className="text-xs" />
              <span>Start: {formatDate(project.startDate)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <FiCalendar className="text-xs" />
              <span>Due: {formatDate(project.dueDate)}</span>
            </div>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-2xl font-bold text-slate-800 mb-1">{project.completion}%</div>
          <div className="text-sm text-slate-500">Complete</div>
        </div>
      </div>

      {/* Progress Bar */}
      <ProgressBar completion={project.completion} />

      {/* Project Description */}
      <p className="text-slate-600 text-sm mt-4 mb-6">{project.description}</p>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Team Members */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <FiUsers className="text-blue-500 text-lg" />
            <h4 className="font-semibold text-slate-800">Team Members</h4>
          </div>
          
          <div className="space-y-3">
            {project.team.map((member) => (
              <div key={member.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 font-medium text-sm">
                    {getInitials(member.name)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-slate-800">{member.name}</span>
                      {member.role === 'Project Manager' && (
                        <FiStar className="text-yellow-500 text-sm" />
                      )}
                    </div>
                    <div className="text-sm text-slate-500">{member.role}</div>
                  </div>
                </div>
                
                {member.role === 'Project Manager' && isProjectManager && (
                  <button
                    onClick={() => setIsAssignModalOpen(true)}
                    className="flex items-center space-x-1 bg-blue-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-600 transition-colors"
                  >
                    <FiPlus className="text-xs" />
                    <span>Assign Task</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <FiDollarSign className="text-green-500 text-lg" />
            <h4 className="font-semibold text-slate-800">Recent Transactions</h4>
          </div>
          
          <TransactionsTable transactions={project.transactions.slice(-3)} />
          
          <button className="text-blue-500 hover:text-blue-600 text-sm mt-2 transition-colors">
            View All Transactions
          </button>
        </div>
      </div>

      {/* Assign Task Modal */}
      {isAssignModalOpen && (
        <AssignTaskModal
          team={project.team}
          onClose={() => setIsAssignModalOpen(false)}
        />
      )}
    </div>
  );
};

export default ProjectCard;

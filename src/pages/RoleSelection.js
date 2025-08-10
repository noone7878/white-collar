import React from 'react';
import { FiUsers, FiUser, FiBriefcase } from 'react-icons/fi';

const RoleSelection = ({ onRoleSelect }) => {
  const roles = [
    {
      id: 'employer',
      title: 'Employer',
      description: 'Manage teams, approve requests, and oversee projects',
      icon: FiBriefcase,
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      id: 'manager',
      title: 'Manager',
      description: 'Lead projects, coordinate with teams, and handle approvals',
      icon: FiUsers,
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      id: 'employee',
      title: 'Employee',
      description: 'Track tasks, view updates, and manage your schedule',
      icon: FiUser,
      color: 'bg-purple-500 hover:bg-purple-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">
            White Collar
          </h1>
          <p className="text-xl text-slate-600">
            Your AI Workplace Companion
          </p>
          <p className="text-slate-500 mt-2">
            Select your role to get started
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {roles.map((role) => {
            const IconComponent = role.icon;
            return (
              <div
                key={role.id}
                onClick={() => onRoleSelect(role.id)}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 p-6"
              >
                <div className={`${role.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors`}>
                  <IconComponent className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-3 text-center">
                  {role.title}
                </h3>
                <p className="text-slate-600 text-center text-sm leading-relaxed">
                  {role.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-slate-400 text-sm">
            This is a preview version using mock data
          </p>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;

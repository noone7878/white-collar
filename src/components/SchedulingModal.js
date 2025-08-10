import React, { useState } from 'react';
import { FiX, FiCheck, FiClock } from 'react-icons/fi';
import { formatTime } from '../utils/helpers';

const SchedulingModal = ({ approval, onClose }) => {
  const [selectedAction, setSelectedAction] = useState('approve');
  const [newTime, setNewTime] = useState('');
  const [newDate, setNewDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send the data to the backend
    console.log('Approval action:', selectedAction, { newTime, newDate });
    
    // Show success message and close
    alert(`${selectedAction === 'approve' ? 'Approved' : 'Alternative time suggested'} successfully!`);
    onClose();
  };

  if (!approval) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-slate-800">
            Handle Request
          </h3>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <FiX className="text-xl" />
          </button>
        </div>

        {/* Request Details */}
        <div className="bg-slate-50 rounded-lg p-4 mb-6">
          <div className="flex items-center space-x-2 mb-2">
            <span className="inline-block bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">
              {approval.requestType}
            </span>
          </div>
          <p className="text-slate-700 mb-2">{approval.description}</p>
          {approval.proposedTime && (
            <div className="flex items-center space-x-1 text-slate-600 text-sm">
              <FiClock className="text-xs" />
              <span>Proposed: {formatTime(approval.proposedTime)}</span>
            </div>
          )}
        </div>

        {/* Action Selection */}
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 mb-6">
            <div>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="action"
                  value="approve"
                  checked={selectedAction === 'approve'}
                  onChange={(e) => setSelectedAction(e.target.value)}
                  className="text-green-500 focus:ring-green-500"
                />
                <div className="flex items-center space-x-2">
                  <FiCheck className="text-green-500" />
                  <span className="text-slate-700">Approve as requested</span>
                </div>
              </label>
            </div>

            <div>
              <label className="flex items-center space-x-3 cursor-pointer mb-3">
                <input
                  type="radio"
                  name="action"
                  value="suggest"
                  checked={selectedAction === 'suggest'}
                  onChange={(e) => setSelectedAction(e.target.value)}
                  className="text-blue-500 focus:ring-blue-500"
                />
                <div className="flex items-center space-x-2">
                  <FiClock className="text-blue-500" />
                  <span className="text-slate-700">Suggest alternative time</span>
                </div>
              </label>

              {selectedAction === 'suggest' && (
                <div className="ml-8 space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">
                      Date
                    </label>
                    <input
                      type="date"
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      required={selectedAction === 'suggest'}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">
                      Time
                    </label>
                    <input
                      type="time"
                      value={newTime}
                      onChange={(e) => setNewTime(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      required={selectedAction === 'suggest'}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-3">
            <button
              type="submit"
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedAction === 'approve'
                  ? 'bg-green-500 text-white hover:bg-green-600'
                  : 'bg-blue-500 text-white hover:bg-blue-600'
              }`}
            >
              {selectedAction === 'approve' ? 'Approve' : 'Suggest Alternative'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SchedulingModal;

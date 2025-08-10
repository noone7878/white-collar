import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiFilter, FiMoreVertical } from 'react-icons/fi';
import ProjectCard from '../components/ProjectCard';
import projectData from '../data/projectdata.json';

const Projects = ({ selectedRole }) => {
  const [filterStatus, setFilterStatus] = useState('All');
  const [sortBy, setSortBy] = useState('completion');
  
  // Filter projects
  const filteredProjects = projectData.projects.filter(project => {
    if (filterStatus === 'All') return true;
    return project.status === filterStatus;
  });
  
  // Sort projects
  const sortedProjects = [...filteredProjects].sort((a, b) => {
    if (sortBy === 'completion') {
      return b.completion - a.completion; // Descending
    } else if (sortBy === 'dueDate') {
      return new Date(a.dueDate) - new Date(b.dueDate); // Ascending (soonest first)
    }
    return 0;
  });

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
              <h1 className="text-2xl font-bold text-slate-800">Projects</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Filter Dropdown */}
              <div className="relative">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="appearance-none bg-white border border-slate-300 rounded-lg px-4 py-2 pr-8 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="On Hold">On Hold</option>
                  <option value="Completed">Completed</option>
                </select>
                <FiFilter className="absolute right-2 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>

              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white border border-slate-300 rounded-lg px-4 py-2 pr-8 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="completion">By Completion</option>
                  <option value="dueDate">By Due Date</option>
                </select>
                <FiMoreVertical className="absolute right-2 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Projects Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="text-sm text-slate-500 mb-1">Total Projects</div>
            <div className="text-2xl font-bold text-slate-800">{projectData.projects.length}</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="text-sm text-slate-500 mb-1">Active</div>
            <div className="text-2xl font-bold text-green-600">
              {projectData.projects.filter(p => p.status === 'Active').length}
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="text-sm text-slate-500 mb-1">On Hold</div>
            <div className="text-2xl font-bold text-orange-600">
              {projectData.projects.filter(p => p.status === 'On Hold').length}
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="text-sm text-slate-500 mb-1">Completed</div>
            <div className="text-2xl font-bold text-blue-600">
              {projectData.projects.filter(p => p.status === 'Completed').length}
            </div>
          </div>
        </div>

        {/* Projects List */}
        <div className="space-y-6">
          {sortedProjects.length > 0 ? (
            sortedProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                currentUserRole={selectedRole}
              />
            ))
          ) : (
            <div className="bg-white rounded-xl shadow-sm p-8 text-center">
              <div className="text-slate-400 text-lg mb-2">No projects found</div>
              <div className="text-slate-500 text-sm">
                Try adjusting your filters to see more projects.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Projects;

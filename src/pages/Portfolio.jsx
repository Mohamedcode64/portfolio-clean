import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PORTFOLIO_TITLE, PORTFOLIO_FILTERS, PORTFOLIO_PROJECTS } from '../config/portfolio';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const navigate = useNavigate();

  // Filter projects based on active filter
  const filteredProjects =
    activeFilter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.type === activeFilter);

  const handleProjectClick = (projectId) => {
    navigate(`/portfolio/${projectId}`);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 sm:p-8 lg:p-10 flex flex-col gap-12 md:gap-14 lg:gap-16">
      {/* Page Header */}
      <div className="relative mb-4">
        <h1 className="text-8xl lg:text-9xl font-bold text-gray-100 leading-none mb-4">
          Portfolio
        </h1>
        <div className="inline-block bg-accent text-white text-sm font-semibold px-3 py-1 rounded">
          {PORTFOLIO_TITLE}
        </div>
      </div>

      {/* Filter Buttons */}
      <section>
        <div className="flex flex-wrap gap-3">
          {PORTFOLIO_FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded font-semibold text-sm transition-all ${
                activeFilter === filter
                  ? 'bg-accent text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => handleProjectClick(project.id)}
              className="group relative aspect-square overflow-hidden rounded-lg bg-gray-200 cursor-pointer"
            >
              {/* Image */}
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                  <span className="text-gray-600 text-sm font-medium">
                    {project.type}
                  </span>
                </div>
              )}

              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300" />

              {/* Title Bar */}
              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 px-4 py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-semibold text-sm">{project.title}</p>
              </div>

              {/* Video Badge */}
              {project.type === 'Video' && (
                <div className="absolute top-3 right-3 bg-accent text-white text-xs font-semibold px-2 py-1 rounded">
                  Video
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-sm">No projects found for this filter.</p>
          </div>
        )}
      </section>
    </div>
  );
}

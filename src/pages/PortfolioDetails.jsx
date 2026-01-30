import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { PORTFOLIO_PROJECTS } from '../config/portfolio';

export default function PortfolioDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const projectIndex = PORTFOLIO_PROJECTS.findIndex((p) => p.id === parseInt(id));
  const project = PORTFOLIO_PROJECTS[projectIndex];

  const [imageIndex, setImageIndex] = useState(0);

  if (!project) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 sm:p-8 lg:p-10">
        <p className="text-gray-600">Project not found</p>
      </div>
    );
  }

  const images = project.images || [project.image].filter(Boolean);

  const handlePrevImage = () => {
    setImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handlePrevProject = () => {
    const prevProject =
      projectIndex === 0
        ? PORTFOLIO_PROJECTS[PORTFOLIO_PROJECTS.length - 1]
        : PORTFOLIO_PROJECTS[projectIndex - 1];
    navigate(`/portfolio/${prevProject.id}`);
    setImageIndex(0);
  };

  const handleNextProject = () => {
    const nextProject =
      projectIndex === PORTFOLIO_PROJECTS.length - 1
        ? PORTFOLIO_PROJECTS[0]
        : PORTFOLIO_PROJECTS[projectIndex + 1];
    navigate(`/portfolio/${nextProject.id}`);
    setImageIndex(0);
  };

  const handleClose = () => {
    navigate('/portfolio');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4 z-50 overflow-y-auto">
      {/* Modal */}
      <div className="w-full max-w-5xl bg-white rounded-lg shadow-2xl my-8">
        {/* Header */}
        <div className="flex items-center justify-between px-6 sm:px-8 lg:px-10 py-6 border-b border-gray-200">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{project.title}</h1>
          <div className="flex items-center gap-3">
            {/* Flip Icon - Previous/Next Project */}
            <button
              onClick={handlePrevProject}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Previous project"
              aria-label="Previous project"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={handleNextProject}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Next project"
              aria-label="Next project"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Close Icon */}
            <button
              onClick={handleClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors ml-2"
              title="Close"
              aria-label="Close"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 p-6 sm:p-8 lg:p-10">
          {/* Left: Image Slider */}
          <div className="lg:col-span-2">
            {/* Image or Video */}
            <div className="relative w-full aspect-video bg-gray-200 rounded-lg overflow-hidden group mb-4">
              {project.video && project.type === 'Video' ? (
                <video
                  src={project.video}
                  controls
                  className="w-full h-full object-cover"
                  autoPlay
                />
              ) : (
                <>
                  <img
                    src={images[imageIndex]}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300"
                  />

                  {/* Left Arrow */}
                  {images.length > 1 && (
                    <button
                      onClick={handlePrevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white rounded-full transition-all"
                      aria-label="Previous image"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                  )}

                  {/* Right Arrow */}
                  {images.length > 1 && (
                    <button
                      onClick={handleNextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white rounded-full transition-all"
                      aria-label="Next image"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  )}
                </>
              )}
            </div>

            {/* Pagination Dots */}
            {images.length > 1 && project.type !== 'Video' && (
              <div className="flex justify-center gap-2">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setImageIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      idx === imageIndex ? 'bg-accent w-8' : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`Go to image ${idx + 1}`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right: Details Panel */}
          <div className="space-y-6">
            {/* Description */}
            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">Description</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{project.description}</p>
            </section>

            {/* Author & Details */}
            <section className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-accent font-semibold">●</span>
                <span className="text-gray-700 font-medium">{project.author}</span>
              </div>
              <a
                href={`https://${project.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-accent hover:underline"
              >
                <span className="text-accent">●</span>
                {project.website}
              </a>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-accent font-semibold">●</span>
                <span className="text-gray-600">{project.date}</span>
              </div>
            </section>

            {/* Technologies */}
            <section>
              <h3 className="text-sm font-bold text-gray-900 mb-3">Technology</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-medium text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {/* Share */}
            <section>
              <h3 className="text-sm font-bold text-gray-900 mb-3">Share</h3>
              <div className="flex gap-4">
                {/* Facebook */}
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-500 hover:text-accent hover:bg-gray-100 rounded-lg transition-colors"
                  title="Share on Facebook"
                  aria-label="Share on Facebook"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>

                {/* Twitter */}
                <a
                  href={`https://twitter.com/intent/tweet?url=${window.location.href}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-500 hover:text-accent hover:bg-gray-100 rounded-lg transition-colors"
                  title="Share on Twitter"
                  aria-label="Share on Twitter"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${window.location.href}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-500 hover:text-accent hover:bg-gray-100 rounded-lg transition-colors"
                  title="Share on LinkedIn"
                  aria-label="Share on LinkedIn"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                  </svg>
                </a>
              </div>
            </section>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="flex items-center justify-between px-6 sm:px-8 lg:px-10 py-6 border-t border-gray-200">
          <button
            onClick={handlePrevProject}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Previous project"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <span className="text-sm text-gray-500">
            {projectIndex + 1} / {PORTFOLIO_PROJECTS.length}
          </span>

          <button
            onClick={handleNextProject}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Next project"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

import { useNavigate, useLocation } from 'react-router-dom';
import { prevPage, nextPage } from '../config/pages';

export default function PageSliderArrows({ onPrev, onNext }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handlePrev = () => {
    const page = prevPage(location.pathname);
    onPrev?.();
    navigate(page.path);
  };

  const handleNext = () => {
    const page = nextPage(location.pathname);
    onNext?.();
    navigate(page.path);
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
      <button
        type="button"
        onClick={handlePrev}
        className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm text-gray-600 hover:text-accent hover:border-accent hover:bg-orange-50/50 transition-colors"
        aria-label="Previous page"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        type="button"
        onClick={handleNext}
        className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm text-gray-600 hover:text-accent hover:border-accent hover:bg-orange-50/50 transition-colors"
        aria-label="Next page"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}

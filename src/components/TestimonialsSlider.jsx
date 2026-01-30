import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const SLIDE_DURATION = 0.4;

export default function TestimonialsSlider({ items }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // 1 = next, -1 = prev
  const total = items.length;
  const current = items[index];

  const goPrev = () => {
    setDirection(-1);
    setIndex((i) => (i > 0 ? i - 1 : total - 1));
  };

  const goNext = () => {
    setDirection(1);
    setIndex((i) => (i < total - 1 ? i + 1 : 0));
  };

  const slideVariants = {
    enter: (d) => ({ x: d > 0 ? '100%' : '-100%' }),
    center: { x: 0 },
    exit: (d) => ({ x: d > 0 ? '-100%' : '100%' }),
  };

  if (!total) return null;

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="overflow-hidden rounded-lg">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={current.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'tween', duration: SLIDE_DURATION, ease: 'easeInOut' }}
            className="w-full"
          >
            <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-5 sm:p-6 flex flex-col min-h-[200px] sm:min-h-[220px]">
              <p className="text-gray-600 text-sm sm:text-[15px] leading-relaxed mb-5 flex-1">
                &ldquo;{current.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 flex-shrink-0">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden flex-shrink-0 bg-gray-200 flex items-center justify-center">
                  {current.image ? (
                    <img src={current.image} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gray-200" aria-hidden="true" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-gray-900 text-sm truncate">{current.name}</p>
                  <p className="text-gray-500 text-xs truncate">{current.title}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-center gap-3 mt-5">
        <button
          type="button"
          onClick={goPrev}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm text-gray-600 hover:text-accent hover:border-accent hover:bg-orange-50/50 transition-colors shrink-0"
          aria-label="Previous testimonial"
        >
          <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          type="button"
          onClick={goNext}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm text-gray-600 hover:text-accent hover:border-accent hover:bg-orange-50/50 transition-colors shrink-0"
          aria-label="Next testimonial"
        >
          <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}

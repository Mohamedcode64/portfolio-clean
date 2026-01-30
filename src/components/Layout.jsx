import { useState, useCallback } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Sidebar from "./Sidebar";
import PageSliderArrows from "./PageSliderArrows";

function getSlideVariants(step) {
  const d = step % 4;

  if (d === 0)
    return {
      initial: { x: "100%" },
      animate: { x: 0 },
      exit: { x: "-100%" },
    };

  if (d === 1)
    return {
      initial: { x: "-100%" },
      animate: { x: 0 },
      exit: { x: "100%" },
    };

  if (d === 2)
    return {
      initial: { y: "100%" },
      animate: { y: 0 },
      exit: { y: "-100%" },
    };

  return {
    initial: { y: "-100%" },
    animate: { y: 0 },
    exit: { y: "100%" },
  };
}

export default function Layout() {
  const location = useLocation();
  const [slideStep, setSlideStep] = useState(0);

  const incStep = useCallback(() => {
    setSlideStep((s) => s + 1);
  }, []);

  const variants = getSlideVariants(slideStep);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col items-center px-4 sm:px-6 md:px-8 lg:px-10 pt-20 md:pt-10 pb-28 md:ml-[100px] overflow-x-hidden overflow-y-auto">
        <div className="w-full max-w-5xl flex flex-col gap-10 md:gap-12 lg:gap-14">
          {/* Page Transition Animation */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.key}
              initial={variants.initial}
              animate={variants.animate}
              exit={variants.exit}
              transition={{
                type: "tween",
                duration: 0.5,
                ease: "easeInOut",
              }}
              className="w-full min-w-0"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Page Arrows */}
      <PageSliderArrows onPrev={incStep} onNext={incStep} />
    </div>
  );
}

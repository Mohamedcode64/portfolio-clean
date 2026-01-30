import { motion } from 'framer-motion';

export default function Home() {
  const subtitle = "Motivational Speaker";

  return (
    <div className="w-full flex flex-col items-center justify-center min-h-[70vh] text-center bg-white">

      {/* Logo */}
      <motion.img
        src="/images/home/logo.png"
        alt="Alex Logo"
        className="w-[220px] sm:w-[280px] md:w-[320px] h-auto select-none"
        initial={{ opacity: 0, scale: 0.9, y: 20, rotate: -3 }}
        animate={{
          opacity: 1,
          scale: 1,
          y: [0, -8, 0],
          rotate: 0
        }}
        transition={{
          opacity: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] },
          scale: { duration: 0.8, ease: [0.34, 1.56, 0.64, 1] },
          y: {
            duration: 0.8,
            ease: [0.34, 1.56, 0.64, 1],
            times: [0, 0.5, 1],
            repeat: Infinity,
            repeatType: "reverse",
            repeatDelay: 2
          },
          rotate: { duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }
        }}
        draggable={false}
      />

      {/* Subtitle */}
      <motion.div
        className="mt-6 text-sm sm:text-base text-gray-600 tracking-[0.25em] uppercase"
        initial={{ opacity: 0 }}
        animate={{
          opacity: [1, 0.75, 1],
          x: [-3, 3, -3]
        }}
        transition={{
          opacity: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5
          },
          x: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5
          }
        }}
      >
        {subtitle.split('').map((char, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: 0.3 + (i * 0.03),
              ease: "easeOut"
            }}
            style={{ display: 'inline-block', whiteSpace: char === ' ' ? 'pre' : 'normal' }}
          >
            {char}
          </motion.span>
        ))}
      </motion.div>

    </div>
  );
}

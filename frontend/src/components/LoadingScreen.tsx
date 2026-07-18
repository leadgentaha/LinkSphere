import { motion } from 'framer-motion';

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[99] flex flex-col items-center justify-center bg-white dark:bg-neutral-950">
      {/* Animated logo */}
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative mb-6"
      >
        <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-2xl">
          <img src="/logo.png" alt="LinkSphere" className="w-full h-full object-cover" />
        </div>
      </motion.div>

      {/* App name */}
      <motion.h1
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-1"
      >
        LinkSphere
      </motion.h1>

      <motion.p
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="text-sm text-neutral-500 mb-8"
      >
        Personal Relationship Manager
      </motion.p>

      {/* Loading bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="w-48 h-1 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden"
      >
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
            ease: 'easeInOut',
          }}
          className="w-full h-full bg-neutral-900 dark:bg-white rounded-full"
        />
      </motion.div>
    </div>
  );
}

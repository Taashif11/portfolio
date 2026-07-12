import { motion } from "framer-motion";

export default function BackgroundEffects() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">

      {/* Blue Blob */}
      <motion.div
        animate={{
          x: [0, 80, 0],
          y: [0, -60, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[-120px] left-[-120px] w-[420px] h-[420px] rounded-full bg-blue-500/20 blur-[130px]"
      />

      {/* Purple Blob */}
      <motion.div
        animate={{
          x: [0, -100, 0],
          y: [0, 80, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[-150px] right-[-150px] w-[500px] h-[500px] rounded-full bg-purple-500/20 blur-[150px]"
      />

      {/* Cyan Blob */}
      <motion.div
        animate={{
          y: [0, 100, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/3 left-1/2 w-[300px] h-[300px] rounded-full bg-cyan-400/10 blur-[120px]"
      />
    </div>
  );
}
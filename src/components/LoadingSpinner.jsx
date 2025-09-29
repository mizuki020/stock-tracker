import { motion } from 'framer-motion'
import { BarChart3 } from 'lucide-react'

export default function LoadingSpinner({ message = "データを読み込み中..." }) {
  const spinVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "linear"
      }
    }
  }

  const pulseVariants = {
    animate: {
      scale: [1, 1.1, 1],
      opacity: [0.7, 1, 0.7],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  const textVariants = {
    animate: {
      opacity: [0.5, 1, 0.5],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-center">
        <div className="relative mb-8">
          {/* 外側のリング */}
          <motion.div
            variants={spinVariants}
            animate="animate"
            className="w-24 h-24 border-4 border-blue-200 border-t-blue-600 rounded-full mx-auto"
          />
          
          {/* 内側のアイコン */}
          <motion.div
            variants={pulseVariants}
            animate="animate"
            className="absolute inset-0 flex items-center justify-center"
          >
            <BarChart3 className="h-8 w-8 text-blue-600" />
          </motion.div>
        </div>
        
        <motion.p
          variants={textVariants}
          animate="animate"
          className="text-lg text-gray-700 font-medium"
        >
          {message}
        </motion.p>
        
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="h-1 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full mt-4 mx-auto max-w-xs"
        />
      </div>
    </div>
  )
}


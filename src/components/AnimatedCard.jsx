import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'

export default function AnimatedCard({ 
  children, 
  className = "", 
  delay = 0, 
  direction = "up",
  ...props 
}) {
  const variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 20 : direction === "down" ? -20 : 0,
      x: direction === "left" ? 20 : direction === "right" ? -20 : 0,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: delay,
        ease: [0.25, 0.25, 0, 1]
      }
    }
  }

  const hoverVariants = {
    hover: {
      y: -2,
      scale: 1.02,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    }
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      whileHover="hover"
      variants={{ ...variants, ...hoverVariants }}
      className={className}
    >
      <Card className="h-full transition-shadow duration-200 hover:shadow-lg" {...props}>
        {children}
      </Card>
    </motion.div>
  )
}

export function AnimatedCardHeader({ children, ...props }) {
  return (
    <CardHeader {...props}>
      {children}
    </CardHeader>
  )
}

export function AnimatedCardContent({ children, ...props }) {
  return (
    <CardContent {...props}>
      {children}
    </CardContent>
  )
}

export function AnimatedCardTitle({ children, ...props }) {
  return (
    <CardTitle {...props}>
      {children}
    </CardTitle>
  )
}

export function AnimatedCardDescription({ children, ...props }) {
  return (
    <CardDescription {...props}>
      {children}
    </CardDescription>
  )
}


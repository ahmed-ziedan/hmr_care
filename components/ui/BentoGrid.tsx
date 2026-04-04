'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string
  children?: React.ReactNode
}) => {
  return (
    <div
      className={cn(
        'grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto',
        className
      )}
    >
      {children}
    </div>
  )
}

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string
  title?: string | React.ReactNode
  description?: string | React.ReactNode
  header?: React.ReactNode
  icon?: React.ReactNode
}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={cn(
        'rounded-2xl border border-white/10 bg-purple-card p-6 flex flex-col justify-between hover:border-pink/40 transition-all duration-300 cursor-default group',
        className
      )}
    >
      <div className="flex flex-col gap-2">
        {header && <div className="mb-2">{header}</div>}
        {icon && <div className="mb-3">{icon}</div>}
        <div className="font-display text-4xl md:text-5xl font-bold text-pink">
          {title}
        </div>
        <div className="font-body text-sm text-gray-400 mt-2 leading-relaxed">
          {description}
        </div>
      </div>
    </motion.div>
  )
}

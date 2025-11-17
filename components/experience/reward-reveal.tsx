'use client'

import { motion } from 'framer-motion'
import { Gift, Download, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BrandGenome } from './brand-genome-engine'
import { WebGLEnvironment } from './webgl-environment'

interface RewardRevealProps {
  reward: {
    type: 'discount' | 'download' | 'text' | 'link'
    title: string
    description?: string
    value?: string
    code?: string
    link?: string
  }
  genome: BrandGenome
}

export function RewardReveal({ reward, genome }: RewardRevealProps) {
  const handleCopy = () => {
    if (reward.code) {
      navigator.clipboard.writeText(reward.code)
    }
  }

  return (
    <div className="min-h-screen relative">
      <WebGLEnvironment genome={genome} sentiment="positive">
        <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotateY: -180 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{
              duration: 1.2,
              ease: [0.34, 1.56, 0.64, 1],
              rotateY: { duration: 0.8 }
            }}
            className="w-full max-w-2xl"
          >
            <div className="glass-dark backdrop-blur-xl rounded-3xl p-12 border border-white/10 shadow-2xl text-center space-y-8">
              {/* Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, duration: 0.6, type: "spring" }}
                className="w-24 h-24 mx-auto rounded-full bg-gradient-primary flex items-center justify-center"
              >
                <Gift className="w-12 h-12 text-white" />
              </motion.div>

              {/* Title */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="space-y-4"
              >
                <h2 className="text-4xl sm:text-5xl font-bold text-white">
                  {reward.title}
                </h2>
                {reward.description && (
                  <p className="text-xl text-white/70">
                    {reward.description}
                  </p>
                )}
              </motion.div>

              {/* Reward Content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 }}
                className="space-y-6"
              >
                {reward.type === 'discount' && reward.code && (
                  <div className="space-y-4">
                    <div className="glass bg-white/5 rounded-2xl p-8 border-2 border-primary/50">
                      <div className="text-sm text-white/50 mb-2">Your Code</div>
                      <div className="text-4xl font-bold text-white tracking-wider font-mono">
                        {reward.code}
                      </div>
                    </div>
                    <Button
                      onClick={handleCopy}
                      className="gradient-primary text-white"
                      size="lg"
                    >
                      <Copy className="mr-2 w-5 h-5" />
                      Copy Code
                    </Button>
                  </div>
                )}

                {reward.type === 'download' && reward.link && (
                  <Button
                    onClick={() => window.open(reward.link, '_blank')}
                    className="gradient-primary text-white"
                    size="lg"
                  >
                    <Download className="mr-2 w-5 h-5" />
                    Download Now
                  </Button>
                )}

                {reward.type === 'link' && reward.link && (
                  <Button
                    onClick={() => window.open(reward.link, '_blank')}
                    className="gradient-primary text-white"
                    size="lg"
                  >
                    Claim Reward
                  </Button>
                )}

                {reward.type === 'text' && reward.value && (
                  <div className="glass bg-white/5 rounded-2xl p-8 border border-white/10">
                    <p className="text-lg text-white">
                      {reward.value}
                    </p>
                  </div>
                )}
              </motion.div>

              {/* Confetti Effect */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ delay: 1, duration: 2 }}
                className="absolute inset-0 pointer-events-none"
              >
                {Array.from({ length: 50 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 rounded-full"
                    style={{
                      background: genome.colors[i % genome.colors.length],
                      left: `${Math.random() * 100}%`,
                      top: -20
                    }}
                    animate={{
                      y: [0, window.innerHeight + 100],
                      x: [0, (Math.random() - 0.5) * 200],
                      rotate: [0, 360],
                      opacity: [1, 0]
                    }}
                    transition={{
                      delay: Math.random() * 0.5,
                      duration: 2 + Math.random(),
                      ease: "easeOut"
                    }}
                  />
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </WebGLEnvironment>
    </div>
  )
}

'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { QuestionInput } from './question-inputs'
import { WebGLEnvironment } from './webgl-environment'
import { BrandGenome, defaultGenome } from './brand-genome-engine'
import { RewardReveal } from './reward-reveal'
import { analyzeSentiment } from '@/lib/utils'

interface Question {
  id: string
  title: string
  description?: string
  type: string
  options?: any
  required?: boolean
}

interface Experience {
  id: string
  title: string
  description?: string
  questions: Question[]
  genome?: BrandGenome
  rewardEnabled?: boolean
  rewardConfig?: any
}

interface ExperienceViewerProps {
  experience: Experience
  onComplete?: (responses: any[]) => void
}

export function ExperienceViewer({ experience, onComplete }: ExperienceViewerProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [responses, setResponses] = useState<Record<string, any>>({})
  const [sentiment, setSentiment] = useState<'positive' | 'neutral' | 'negative'>('neutral')
  const [isComplete, setIsComplete] = useState(false)
  const [showReward, setShowReward] = useState(false)

  const currentQuestion = experience.questions[currentQuestionIndex]
  const isLastQuestion = currentQuestionIndex === experience.questions.length - 1
  const progress = ((currentQuestionIndex + 1) / experience.questions.length) * 100

  const genome = experience.genome || defaultGenome

  useEffect(() => {
    // Analyze overall sentiment from all text responses
    const textResponses = Object.values(responses)
      .filter(v => typeof v === 'string')
      .join(' ')

    if (textResponses) {
      const analysis = analyzeSentiment(textResponses)
      setSentiment(analysis.label)
    }
  }, [responses])

  const handleAnswer = (value: any) => {
    setResponses(prev => ({
      ...prev,
      [currentQuestion.id]: value
    }))
  }

  const handleNext = () => {
    if (currentQuestion.required && !responses[currentQuestion.id]) {
      return
    }

    if (isLastQuestion) {
      setIsComplete(true)
      if (experience.rewardEnabled) {
        setTimeout(() => setShowReward(true), 500)
      }
      if (onComplete) {
        const formattedResponses = experience.questions.map(q => ({
          questionId: q.id,
          value: responses[q.id]
        }))
        onComplete(formattedResponses)
      }
    } else {
      setCurrentQuestionIndex(prev => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1)
    }
  }

  const handleKeyPress = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      handleNext()
    }
  }

  useEffect(() => {
    window.addEventListener('keypress', handleKeyPress)
    return () => window.removeEventListener('keypress', handleKeyPress)
  }, [currentQuestionIndex, responses])

  if (showReward && experience.rewardConfig) {
    return <RewardReveal reward={experience.rewardConfig} genome={genome} />
  }

  return (
    <div className="min-h-screen relative">
      <WebGLEnvironment genome={genome} sentiment={sentiment}>
        <div className="relative z-10 min-h-screen flex flex-col">
          {/* Progress Bar */}
          <div className="fixed top-0 left-0 right-0 z-50">
            <motion.div
              className="h-1 bg-gradient-primary"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
            <AnimatePresence mode="wait">
              {!isComplete ? (
                <motion.div
                  key={currentQuestionIndex}
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -20 }}
                  transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                  className="w-full max-w-2xl"
                >
                  <div className="glass-dark backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-white/10 shadow-2xl">
                    {/* Question Number */}
                    <div className="text-white/50 text-sm mb-4">
                      Question {currentQuestionIndex + 1} of {experience.questions.length}
                    </div>

                    {/* Question Title */}
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                      {currentQuestion.title}
                    </h2>

                    {/* Question Description */}
                    {currentQuestion.description && (
                      <p className="text-white/70 mb-8">
                        {currentQuestion.description}
                      </p>
                    )}

                    {/* Input Component */}
                    <div className="mb-8">
                      <QuestionInput
                        question={currentQuestion}
                        value={responses[currentQuestion.id]}
                        onChange={handleAnswer}
                      />
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center justify-between gap-4">
                      {currentQuestionIndex > 0 ? (
                        <Button
                          variant="ghost"
                          onClick={handlePrevious}
                          className="text-white hover:bg-white/10"
                        >
                          Back
                        </Button>
                      ) : (
                        <div />
                      )}

                      <Button
                        onClick={handleNext}
                        disabled={currentQuestion.required && !responses[currentQuestion.id]}
                        className="gradient-primary text-white px-8"
                        size="lg"
                      >
                        {isLastQuestion ? 'Submit' : 'Next'}
                        <ChevronRight className="ml-2 w-5 h-5" />
                      </Button>
                    </div>

                    {/* Hint */}
                    <div className="mt-4 text-center text-white/40 text-sm">
                      Press Enter to continue
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
                  className="text-center space-y-6"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
                    className="w-24 h-24 mx-auto rounded-full bg-gradient-primary flex items-center justify-center"
                  >
                    <Check className="w-12 h-12 text-white" />
                  </motion.div>

                  <h2 className="text-4xl sm:text-5xl font-bold text-white">
                    Thank you!
                  </h2>
                  <p className="text-xl text-white/70 max-w-md mx-auto">
                    Your feedback has been submitted successfully.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </WebGLEnvironment>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Loader2, Check, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useRouter } from 'next/navigation'

export default function CreateWithAIPage() {
  const [prompt, setPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedExperience, setGeneratedExperience] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    setError(null)

    try {
      const response = await fetch('/api/generate-experience', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      })

      if (!response.ok) {
        throw new Error('Failed to generate experience')
      }

      const data = await response.json()
      setGeneratedExperience(data)
    } catch (err) {
      setError('Failed to generate experience. Please try again.')
      console.error(err)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSave = async () => {
    if (!generatedExperience) return

    try {
      const response = await fetch('/api/experiences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(generatedExperience)
      })

      if (!response.ok) {
        throw new Error('Failed to save experience')
      }

      const data = await response.json()
      router.push(`/dashboard/experiences/${data.id}`)
    } catch (err) {
      setError('Failed to save experience. Please try again.')
      console.error(err)
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-primary">
          <Sparkles className="w-5 h-5" />
          <span className="font-medium">AI Experience Generator</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white">
          Create your experience
          <br />
          <span className="text-gradient">in one sentence</span>
        </h1>
        <p className="text-xl text-white/70 max-w-2xl mx-auto">
          Describe what you want to collect feedback on, and our AI will build
          a complete immersive experience with questions, logic, and design.
        </p>
      </div>

      {/* Prompt Input */}
      {!generatedExperience && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Card className="glass-dark border-white/10">
            <CardContent className="p-6 space-y-4">
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Example: Create a product feedback survey for our new mobile app with questions about usability, features, and overall satisfaction. Include a discount code at the end."
                className="min-h-32 text-lg glass-dark border-white/20 text-white placeholder:text-white/50 resize-none"
                disabled={isGenerating}
              />
              <Button
                onClick={handleGenerate}
                disabled={!prompt.trim() || isGenerating}
                className="w-full gradient-primary text-white text-lg h-14"
                size="lg"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                    Generating your experience...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 w-5 h-5" />
                    Generate Experience
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {error && (
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
              {error}
            </div>
          )}

          {/* Examples */}
          <Card className="glass-dark border-white/10">
            <CardHeader>
              <CardTitle className="text-white text-lg">Try these examples</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {examples.map((example, i) => (
                <button
                  key={i}
                  onClick={() => setPrompt(example)}
                  className="w-full text-left p-4 rounded-lg glass hover:bg-white/5 smooth-transition"
                  disabled={isGenerating}
                >
                  <p className="text-white/70">{example}</p>
                </button>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Generated Experience Preview */}
      {generatedExperience && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <Card className="glass-dark border-white/10">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-green-400">
                    <Check className="w-5 h-5" />
                    <span className="text-sm font-medium">Generated Successfully</span>
                  </div>
                  <CardTitle className="text-white text-2xl">
                    {generatedExperience.title}
                  </CardTitle>
                  {generatedExperience.description && (
                    <p className="text-white/70">{generatedExperience.description}</p>
                  )}
                </div>
                <Button
                  onClick={handleSave}
                  className="gradient-primary text-white"
                  size="lg"
                >
                  Save & Continue
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Experience Type */}
              <div className="flex items-center gap-2 text-sm">
                <span className="text-white/50">Type:</span>
                <span className="px-3 py-1 rounded-full glass text-white">
                  {generatedExperience.type}
                </span>
              </div>

              {/* Questions Preview */}
              <div className="space-y-3">
                <h3 className="text-white font-semibold">
                  Questions ({generatedExperience.questions?.length || 0})
                </h3>
                {generatedExperience.questions?.map((question: any, index: number) => (
                  <div key={index} className="p-4 rounded-lg glass border border-white/10">
                    <div className="flex items-start gap-3">
                      <span className="text-white/50 text-sm">Q{index + 1}</span>
                      <div className="flex-1 space-y-2">
                        <p className="text-white">{question.title}</p>
                        {question.description && (
                          <p className="text-white/50 text-sm">{question.description}</p>
                        )}
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-1 rounded text-xs glass text-white/70">
                            {question.type}
                          </span>
                          {question.required && (
                            <span className="px-2 py-1 rounded text-xs bg-red-500/20 text-red-400">
                              Required
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Reward Configuration */}
              {generatedExperience.rewardEnabled && (
                <div className="p-4 rounded-lg glass border border-primary/30 bg-primary/5">
                  <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Reward Configured
                  </h3>
                  <p className="text-white/70 text-sm">
                    A reward will be revealed to users upon completion
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button
              onClick={() => {
                setGeneratedExperience(null)
                setPrompt('')
              }}
              variant="outline"
              className="flex-1 border-white/20 text-white hover:bg-white/10"
            >
              Start Over
            </Button>
            <Button
              onClick={handleSave}
              className="flex-1 gradient-primary text-white"
              size="lg"
            >
              Save & Continue to Editor
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  )
}

const examples = [
  "Create an event registration form for our annual tech conference with questions about dietary preferences, session interests, and t-shirt size.",
  "Build a product feedback survey for a SaaS tool with NPS score, feature requests, and improvement suggestions.",
  "Make an employee satisfaction survey with questions about work environment, management, and company culture.",
  "Create a customer service feedback form with emoji ratings and follow-up questions based on sentiment.",
]

'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Slider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Upload, Mic, StopCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface QuestionInputProps {
  question: {
    id: string
    title: string
    description?: string
    type: string
    options?: any
    required?: boolean
  }
  value: any
  onChange: (value: any) => void
}

export function QuestionInput({ question, value, onChange }: QuestionInputProps) {
  switch (question.type) {
    case 'text':
      return <TextInput question={question} value={value} onChange={onChange} />
    case 'multiline':
      return <MultilineInput question={question} value={value} onChange={onChange} />
    case 'slider':
      return <SliderInput question={question} value={value} onChange={onChange} />
    case 'choice':
      return <ChoiceInput question={question} value={value} onChange={onChange} />
    case 'multiple':
      return <MultipleChoiceInput question={question} value={value} onChange={onChange} />
    case 'emoji':
      return <EmojiInput question={question} value={value} onChange={onChange} />
    case 'rating':
      return <RatingInput question={question} value={value} onChange={onChange} />
    case 'voice':
      return <VoiceInput question={question} value={value} onChange={onChange} />
    case 'file':
      return <FileInput question={question} value={value} onChange={onChange} />
    default:
      return <TextInput question={question} value={value} onChange={onChange} />
  }
}

function TextInput({ question, value, onChange }: QuestionInputProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-2"
    >
      <Input
        type="text"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={question.description || 'Type your answer...'}
        className="text-lg h-12 glass-dark border-white/20 text-white placeholder:text-white/50"
        autoFocus
      />
    </motion.div>
  )
}

function MultilineInput({ question, value, onChange }: QuestionInputProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-2"
    >
      <Textarea
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={question.description || 'Share your thoughts...'}
        className="text-lg min-h-32 glass-dark border-white/20 text-white placeholder:text-white/50 resize-none"
        autoFocus
      />
    </motion.div>
  )
}

function SliderInput({ question, value, onChange }: QuestionInputProps) {
  const min = question.options?.min || 0
  const max = question.options?.max || 10
  const step = question.options?.step || 1
  const currentValue = value ?? Math.floor((min + max) / 2)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div className="space-y-4">
        <div className="flex justify-between text-white/70 text-sm">
          <span>{question.options?.minLabel || min}</span>
          <span className="text-3xl font-bold text-white">{currentValue}</span>
          <span>{question.options?.maxLabel || max}</span>
        </div>
        <Slider
          min={min}
          max={max}
          step={step}
          value={[currentValue]}
          onValueChange={([val]) => onChange(val)}
          className="py-4"
        />
      </div>
    </motion.div>
  )
}

function ChoiceInput({ question, value, onChange }: QuestionInputProps) {
  const options = question.options?.choices || []

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-3"
    >
      {options.map((option: string, index: number) => (
        <motion.button
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          onClick={() => onChange(option)}
          className={cn(
            "w-full p-4 rounded-xl text-left smooth-transition",
            "glass-dark border border-white/10 hover:border-white/30",
            "text-white hover:scale-[1.02]",
            value === option && "border-primary bg-primary/20"
          )}
        >
          {option}
        </motion.button>
      ))}
    </motion.div>
  )
}

function MultipleChoiceInput({ question, value, onChange }: QuestionInputProps) {
  const options = question.options?.choices || []
  const selected = Array.isArray(value) ? value : []

  const toggleOption = (option: string) => {
    if (selected.includes(option)) {
      onChange(selected.filter((v: string) => v !== option))
    } else {
      onChange([...selected, option])
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-3"
    >
      {options.map((option: string, index: number) => (
        <motion.button
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          onClick={() => toggleOption(option)}
          className={cn(
            "w-full p-4 rounded-xl text-left smooth-transition",
            "glass-dark border border-white/10 hover:border-white/30",
            "text-white hover:scale-[1.02] flex items-center gap-3",
            selected.includes(option) && "border-primary bg-primary/20"
          )}
        >
          <div
            className={cn(
              "w-5 h-5 rounded border-2 flex items-center justify-center smooth-transition",
              selected.includes(option) ? "bg-primary border-primary" : "border-white/30"
            )}
          >
            {selected.includes(option) && (
              <svg
                className="w-3 h-3 text-white"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
          {option}
        </motion.button>
      ))}
    </motion.div>
  )
}

const emojis = ['😄', '😊', '😐', '😕', '😢']
const emojiLabels = ['Great', 'Good', 'Okay', 'Poor', 'Bad']

function EmojiInput({ question, value, onChange }: QuestionInputProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-4"
    >
      <div className="flex justify-center gap-4">
        {emojis.map((emoji, index) => (
          <motion.button
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onChange(index)}
            className={cn(
              "text-5xl p-4 rounded-2xl smooth-transition",
              value === index && "bg-white/10 scale-110"
            )}
          >
            {emoji}
          </motion.button>
        ))}
      </div>
      {value !== undefined && value !== null && (
        <p className="text-center text-white/70">{emojiLabels[value]}</p>
      )}
    </motion.div>
  )
}

function RatingInput({ question, value, onChange }: QuestionInputProps) {
  const max = question.options?.max || 5

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-4"
    >
      <div className="flex justify-center gap-2">
        {Array.from({ length: max }).map((_, index) => (
          <motion.button
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onChange(index + 1)}
            className="group"
          >
            <svg
              className={cn(
                "w-12 h-12 smooth-transition",
                index < (value || 0)
                  ? "fill-yellow-400 text-yellow-400"
                  : "fill-none text-white/30 group-hover:text-white/50"
              )}
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </motion.button>
        ))}
      </div>
      {value && (
        <p className="text-center text-white/70">
          {value} out of {max} stars
        </p>
      )}
    </motion.div>
  )
}

function VoiceInput({ question, value, onChange }: QuestionInputProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState(value || '')

  const startRecording = () => {
    setIsRecording(true)
    // Implement Web Speech API or similar
    // This is a placeholder for the actual implementation
  }

  const stopRecording = () => {
    setIsRecording(false)
    onChange(transcript)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-4"
    >
      <div className="flex flex-col items-center gap-4">
        <Button
          size="lg"
          onClick={isRecording ? stopRecording : startRecording}
          className={cn(
            "w-20 h-20 rounded-full",
            isRecording ? "bg-red-500 hover:bg-red-600 animate-pulse" : "gradient-primary"
          )}
        >
          {isRecording ? (
            <StopCircle className="w-8 h-8" />
          ) : (
            <Mic className="w-8 h-8" />
          )}
        </Button>
        <p className="text-white/70 text-sm">
          {isRecording ? 'Tap to stop recording' : 'Tap to start recording'}
        </p>
      </div>
      {transcript && (
        <div className="glass-dark p-4 rounded-xl text-white">
          {transcript}
        </div>
      )}
    </motion.div>
  )
}

function FileInput({ question, value, onChange }: QuestionInputProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [fileName, setFileName] = useState<string | null>(value?.name || null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFileName(file.name)
      onChange(file)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-4"
    >
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileChange}
        className="hidden"
        accept={question.options?.accept}
      />
      <button
        onClick={() => fileInputRef.current?.click()}
        className="w-full p-8 rounded-xl glass-dark border-2 border-dashed border-white/20 hover:border-white/40 smooth-transition flex flex-col items-center gap-3 text-white"
      >
        <Upload className="w-12 h-12 text-white/50" />
        <div className="text-center">
          {fileName ? (
            <>
              <p className="font-medium">{fileName}</p>
              <p className="text-sm text-white/50">Click to change file</p>
            </>
          ) : (
            <>
              <p className="font-medium">Click to upload</p>
              <p className="text-sm text-white/50">
                {question.options?.accept || 'Any file type'}
              </p>
            </>
          )}
        </div>
      </button>
    </motion.div>
  )
}

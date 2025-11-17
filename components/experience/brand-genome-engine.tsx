'use client'

import { useState, useEffect } from 'react'
import { analyzeBrandFromLogo } from '@/lib/openai'

export interface BrandGenome {
  colors: string[]
  personality: string[]
  motionStyle: 'subtle' | 'dynamic' | 'energetic'
  tone: string
  visualTheme: {
    particleCount: number
    gradientIntensity: number
    motionSpeed: number
    atmosphericDepth: number
  }
}

interface BrandGenomeEngineProps {
  logoUrl?: string
  websiteUrl?: string
  onAnalysisComplete?: (genome: BrandGenome) => void
}

export function useBrandGenome(logoUrl?: string, websiteUrl?: string) {
  const [genome, setGenome] = useState<BrandGenome | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!logoUrl) return

    const analyze = async () => {
      setLoading(true)
      setError(null)

      try {
        const result = await analyzeBrandFromLogo(logoUrl, websiteUrl)

        if (result) {
          const genome: BrandGenome = {
            colors: result.colors || ['#8B5CF6', '#3B82F6', '#10B981'],
            personality: result.personality || ['professional', 'modern'],
            motionStyle: result.motionStyle || 'subtle',
            tone: result.tone || 'friendly',
            visualTheme: {
              particleCount: result.motionStyle === 'energetic' ? 1000 :
                            result.motionStyle === 'dynamic' ? 500 : 200,
              gradientIntensity: result.personality?.includes('vibrant') ? 0.8 : 0.5,
              motionSpeed: result.motionStyle === 'energetic' ? 1.5 :
                          result.motionStyle === 'dynamic' ? 1.0 : 0.6,
              atmosphericDepth: 1.0
            }
          }
          setGenome(genome)
        }
      } catch (err) {
        setError('Failed to analyze brand')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    analyze()
  }, [logoUrl, websiteUrl])

  return { genome, loading, error }
}

export function BrandGenomeEngine({
  logoUrl,
  websiteUrl,
  onAnalysisComplete
}: BrandGenomeEngineProps) {
  const { genome, loading, error } = useBrandGenome(logoUrl, websiteUrl)

  useEffect(() => {
    if (genome && onAnalysisComplete) {
      onAnalysisComplete(genome)
    }
  }, [genome, onAnalysisComplete])

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary border-t-transparent" />
        <span>Analyzing your brand...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-sm text-red-500">
        {error}
      </div>
    )
  }

  if (!genome) return null

  return (
    <div className="space-y-4 p-4 rounded-lg glass">
      <h3 className="font-semibold">Brand Genome Generated</h3>
      <div className="space-y-2 text-sm">
        <div>
          <span className="text-muted-foreground">Colors:</span>
          <div className="flex gap-2 mt-1">
            {genome.colors.map((color, i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-md"
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>
        </div>
        <div>
          <span className="text-muted-foreground">Personality: </span>
          <span>{genome.personality.join(', ')}</span>
        </div>
        <div>
          <span className="text-muted-foreground">Motion Style: </span>
          <span className="capitalize">{genome.motionStyle}</span>
        </div>
        <div>
          <span className="text-muted-foreground">Tone: </span>
          <span className="capitalize">{genome.tone}</span>
        </div>
      </div>
    </div>
  )
}

// Default genome for experiences without custom branding
export const defaultGenome: BrandGenome = {
  colors: ['#8B5CF6', '#3B82F6', '#10B981'],
  personality: ['professional', 'modern', 'friendly'],
  motionStyle: 'subtle',
  tone: 'friendly',
  visualTheme: {
    particleCount: 300,
    gradientIntensity: 0.5,
    motionSpeed: 1.0,
    atmosphericDepth: 1.0
  }
}

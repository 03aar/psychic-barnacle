'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Plus,
  Settings,
  Eye,
  Palette,
  Save,
  Play,
  Trash2,
  GripVertical
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default function ExperienceEditorPage() {
  const params = useParams()
  const [activeTab, setActiveTab] = useState('builder')
  const [experience, setExperience] = useState({
    title: 'Product Feedback Survey',
    description: 'Help us improve our product',
    questions: [
      {
        id: '1',
        title: 'How would you rate your overall experience?',
        type: 'rating',
        required: true
      },
      {
        id: '2',
        title: 'What do you like most about our product?',
        type: 'multiline',
        required: false
      }
    ]
  })

  const questionTypes = [
    { value: 'text', label: 'Short Text' },
    { value: 'multiline', label: 'Long Text' },
    { value: 'choice', label: 'Multiple Choice' },
    { value: 'multiple', label: 'Checkboxes' },
    { value: 'slider', label: 'Slider' },
    { value: 'rating', label: 'Star Rating' },
    { value: 'emoji', label: 'Emoji Scale' },
    { value: 'file', label: 'File Upload' },
  ]

  const addQuestion = () => {
    const newQuestion = {
      id: Date.now().toString(),
      title: 'New Question',
      type: 'text',
      required: false
    }
    setExperience({
      ...experience,
      questions: [...experience.questions, newQuestion]
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">{experience.title}</h1>
          <p className="text-white/70">Edit your experience</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
            <Eye className="mr-2 w-4 h-4" />
            Preview
          </Button>
          <Button className="gradient-primary text-white">
            <Save className="mr-2 w-4 h-4" />
            Save Changes
          </Button>
        </div>
      </div>

      {/* Main Editor */}
      <div className="grid lg:grid-cols-[1fr_400px] gap-6">
        {/* Left Panel - Builder */}
        <div className="space-y-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="glass-dark border border-white/10">
              <TabsTrigger value="builder">Builder</TabsTrigger>
              <TabsTrigger value="design">Design</TabsTrigger>
              <TabsTrigger value="logic">Logic</TabsTrigger>
              <TabsTrigger value="reward">Reward</TabsTrigger>
            </TabsList>

            <TabsContent value="builder" className="space-y-4">
              {/* Experience Settings */}
              <Card className="glass-dark border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Experience Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-white">Title</Label>
                    <Input
                      value={experience.title}
                      onChange={(e) => setExperience({ ...experience, title: e.target.value })}
                      className="glass-dark border-white/20 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white">Description</Label>
                    <Input
                      value={experience.description}
                      onChange={(e) => setExperience({ ...experience, description: e.target.value })}
                      className="glass-dark border-white/20 text-white"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Questions */}
              <Card className="glass-dark border-white/10">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white">Questions</CardTitle>
                    <Button
                      onClick={addQuestion}
                      size="sm"
                      className="gradient-primary text-white"
                    >
                      <Plus className="mr-2 w-4 h-4" />
                      Add Question
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {experience.questions.map((question, index) => (
                    <div
                      key={question.id}
                      className="p-4 rounded-lg glass border border-white/10 space-y-3"
                    >
                      <div className="flex items-start gap-3">
                        <GripVertical className="w-5 h-5 text-white/30 cursor-move mt-2" />
                        <div className="flex-1 space-y-3">
                          <Input
                            value={question.title}
                            onChange={(e) => {
                              const updated = [...experience.questions]
                              updated[index].title = e.target.value
                              setExperience({ ...experience, questions: updated })
                            }}
                            className="glass-dark border-white/20 text-white font-medium"
                          />
                          <div className="flex items-center gap-3">
                            <select
                              value={question.type}
                              onChange={(e) => {
                                const updated = [...experience.questions]
                                updated[index].type = e.target.value
                                setExperience({ ...experience, questions: updated })
                              }}
                              className="px-3 py-1.5 rounded-lg glass-dark border border-white/20 text-white text-sm bg-transparent"
                            >
                              {questionTypes.map(type => (
                                <option key={type.value} value={type.value}>
                                  {type.label}
                                </option>
                              ))}
                            </select>
                            <label className="flex items-center gap-2 text-sm text-white/70 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={question.required}
                                onChange={(e) => {
                                  const updated = [...experience.questions]
                                  updated[index].required = e.target.checked
                                  setExperience({ ...experience, questions: updated })
                                }}
                                className="rounded"
                              />
                              Required
                            </label>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-red-400 hover:bg-red-500/10"
                          onClick={() => {
                            setExperience({
                              ...experience,
                              questions: experience.questions.filter(q => q.id !== question.id)
                            })
                          }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="design">
              <BrandWorldEditor />
            </TabsContent>

            <TabsContent value="logic" className="space-y-4">
              <Card className="glass-dark border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Conditional Logic</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/70">
                    Configure question routing based on previous answers
                  </p>
                  <Button className="mt-4 gradient-primary text-white" size="sm">
                    <Plus className="mr-2 w-4 h-4" />
                    Add Logic Rule
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reward" className="space-y-4">
              <Card className="glass-dark border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Reward Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">Enable Reward</p>
                      <p className="text-white/50 text-sm">
                        Show a reward after completion
                      </p>
                    </div>
                    <input type="checkbox" className="toggle" />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Panel - Live Preview */}
        <Card className="glass-dark border-white/10 lg:sticky lg:top-6 h-fit">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Eye className="w-5 h-5" />
              Live Preview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-[9/16] bg-black/20 rounded-xl flex items-center justify-center border border-white/10">
              <p className="text-white/50 text-sm">Preview will appear here</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function BrandWorldEditor() {
  const [brandConfig, setBrandConfig] = useState({
    primaryColor: '#8B5CF6',
    motionSpeed: 1.0,
    particleStyle: 'subtle',
    atmosphereDepth: 1.0
  })

  return (
    <Card className="glass-dark border-white/10">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Palette className="w-5 h-5" />
          Brand World Settings
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label className="text-white">Primary Color</Label>
          <div className="flex gap-2">
            <Input
              type="color"
              value={brandConfig.primaryColor}
              onChange={(e) => setBrandConfig({ ...brandConfig, primaryColor: e.target.value })}
              className="w-16 h-10 cursor-pointer"
            />
            <Input
              value={brandConfig.primaryColor}
              onChange={(e) => setBrandConfig({ ...brandConfig, primaryColor: e.target.value })}
              className="glass-dark border-white/20 text-white"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-white">Motion Speed</Label>
            <span className="text-white/50 text-sm">{brandConfig.motionSpeed}x</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={brandConfig.motionSpeed}
            onChange={(e) => setBrandConfig({ ...brandConfig, motionSpeed: parseFloat(e.target.value) })}
            className="w-full"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-white">Particle Style</Label>
          <select
            value={brandConfig.particleStyle}
            onChange={(e) => setBrandConfig({ ...brandConfig, particleStyle: e.target.value })}
            className="w-full px-3 py-2 rounded-lg glass-dark border border-white/20 text-white bg-transparent"
          >
            <option value="subtle">Subtle</option>
            <option value="dynamic">Dynamic</option>
            <option value="energetic">Energetic</option>
          </select>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-white">Atmospheric Depth</Label>
            <span className="text-white/50 text-sm">{brandConfig.atmosphereDepth.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min="0"
            max="2"
            step="0.1"
            value={brandConfig.atmosphereDepth}
            onChange={(e) => setBrandConfig({ ...brandConfig, atmosphereDepth: parseFloat(e.target.value) })}
            className="w-full"
          />
        </div>

        <Button className="w-full gradient-primary text-white">
          <Play className="mr-2 w-4 h-4" />
          Preview Changes
        </Button>
      </CardContent>
    </Card>
  )
}

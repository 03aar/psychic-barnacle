'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { TrendingUp, TrendingDown, Minus, Smile, Frown, Meh } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function InsightsPage() {
  const [selectedExperience, setSelectedExperience] = useState('all')
  const [timeRange, setTimeRange] = useState('7d')

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Insights</h1>
          <p className="text-white/70 text-lg">
            AI-powered analytics and sentiment analysis
          </p>
        </div>

        {/* Filters */}
        <div className="flex gap-2">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 rounded-lg glass-dark border border-white/20 text-white bg-transparent"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="all">All time</option>
          </select>
        </div>
      </div>

      {/* Sentiment Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sentimentStats.map((stat, i) => (
          <Card key={i} className="glass-dark border-white/10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center",
                  stat.color
                )}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className={cn(
                  "flex items-center gap-1 text-sm",
                  stat.trend > 0 ? "text-green-400" : stat.trend < 0 ? "text-red-400" : "text-white/50"
                )}>
                  {stat.trend > 0 ? <TrendingUp className="w-4 h-4" /> :
                   stat.trend < 0 ? <TrendingDown className="w-4 h-4" /> :
                   <Minus className="w-4 h-4" />}
                  {Math.abs(stat.trend)}%
                </div>
              </div>
              <div>
                <p className="text-white/50 text-sm">{stat.label}</p>
                <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
                <p className="text-white/70 text-sm mt-2">{stat.responses} responses</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Analytics */}
      <Tabs defaultValue="sentiment" className="space-y-6">
        <TabsList className="glass-dark border border-white/10">
          <TabsTrigger value="sentiment">Sentiment Analysis</TabsTrigger>
          <TabsTrigger value="topics">Topic Clusters</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="summary">AI Summary</TabsTrigger>
        </TabsList>

        <TabsContent value="sentiment" className="space-y-6">
          {/* Sentiment Heatmap */}
          <Card className="glass-dark border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Sentiment Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end gap-2">
                {sentimentTimeline.map((day, i) => (
                  <div key={i} className="flex-1 space-y-1">
                    <div className="space-y-1">
                      <div
                        className="bg-green-500/50 rounded-t"
                        style={{ height: `${day.positive * 2}px` }}
                        title={`${day.positive}% positive`}
                      />
                      <div
                        className="bg-yellow-500/50"
                        style={{ height: `${day.neutral * 2}px` }}
                        title={`${day.neutral}% neutral`}
                      />
                      <div
                        className="bg-red-500/50 rounded-b"
                        style={{ height: `${day.negative * 2}px` }}
                        title={`${day.negative}% negative`}
                      />
                    </div>
                    <p className="text-xs text-white/50 text-center">{day.label}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Sentiment Distribution */}
          <Card className="glass-dark border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Response Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { label: 'Positive', value: 62, color: 'bg-green-500', count: 1764 },
                  { label: 'Neutral', value: 28, color: 'bg-yellow-500', count: 796 },
                  { label: 'Negative', value: 10, color: 'bg-red-500', count: 287 },
                ].map((item, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white">{item.label}</span>
                      <span className="text-white/70">{item.count} ({item.value}%)</span>
                    </div>
                    <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className={cn("h-full rounded-full", item.color)}
                        style={{ width: `${item.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="topics" className="space-y-6">
          <Card className="glass-dark border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Common Topics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topics.map((topic, i) => (
                  <div key={i} className="p-4 rounded-lg glass border border-white/10">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-white font-medium">{topic.name}</h3>
                      <span className="text-white/50 text-sm">{topic.mentions} mentions</span>
                    </div>
                    <p className="text-white/70 text-sm mb-3">{topic.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {topic.keywords.map((keyword, j) => (
                        <span
                          key={j}
                          className="px-2 py-1 rounded-full glass text-xs text-white/70"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card className="glass-dark border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Response Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end gap-3">
                {responseTrend.map((day, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full bg-gradient-primary rounded-t"
                      style={{ height: `${(day.count / 80) * 100}%` }}
                      title={`${day.count} responses`}
                    />
                    <p className="text-xs text-white/50">{day.label}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="summary" className="space-y-6">
          <Card className="glass-dark border-white/10">
            <CardHeader>
              <CardTitle className="text-white">AI-Generated Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-white font-semibold mb-2">Key Findings</h3>
                  <ul className="space-y-2">
                    {keyFindings.map((finding, i) => (
                      <li key={i} className="text-white/70 flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{finding}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-white font-semibold mb-2">Recommendations</h3>
                  <ul className="space-y-2">
                    {recommendations.map((rec, i) => (
                      <li key={i} className="text-white/70 flex items-start gap-2">
                        <span className="text-green-400 mt-1">✓</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

const sentimentStats = [
  {
    label: 'Positive Feedback',
    value: '62%',
    responses: 1764,
    trend: 8,
    icon: Smile,
    color: 'bg-green-500/20'
  },
  {
    label: 'Neutral Feedback',
    value: '28%',
    responses: 796,
    trend: -3,
    icon: Meh,
    color: 'bg-yellow-500/20'
  },
  {
    label: 'Negative Feedback',
    value: '10%',
    responses: 287,
    trend: -5,
    icon: Frown,
    color: 'bg-red-500/20'
  },
]

const sentimentTimeline = [
  { label: 'Mon', positive: 65, neutral: 25, negative: 10 },
  { label: 'Tue', positive: 58, neutral: 30, negative: 12 },
  { label: 'Wed', positive: 70, neutral: 22, negative: 8 },
  { label: 'Thu', positive: 62, neutral: 28, negative: 10 },
  { label: 'Fri', positive: 68, neutral: 24, negative: 8 },
  { label: 'Sat', positive: 55, neutral: 35, negative: 10 },
  { label: 'Sun', positive: 60, neutral: 30, negative: 10 },
]

const topics = [
  {
    name: 'User Experience',
    mentions: 342,
    description: 'Feedback about ease of use, navigation, and overall user interface',
    keywords: ['easy to use', 'intuitive', 'navigation', 'UI']
  },
  {
    name: 'Performance',
    mentions: 218,
    description: 'Comments about speed, reliability, and technical performance',
    keywords: ['fast', 'slow', 'loading', 'responsive']
  },
  {
    name: 'Features',
    mentions: 187,
    description: 'Requests and feedback about specific features and functionality',
    keywords: ['feature request', 'missing', 'would like', 'suggestion']
  },
]

const responseTrend = [
  { label: 'Mon', count: 45 },
  { label: 'Tue', count: 62 },
  { label: 'Wed', count: 78 },
  { label: 'Thu', count: 56 },
  { label: 'Fri', count: 72 },
  { label: 'Sat', count: 34 },
  { label: 'Sun', count: 41 },
]

const keyFindings = [
  'Overall satisfaction has increased by 12% compared to last month',
  'Users consistently praise the intuitive interface and ease of use',
  'Performance issues during peak hours mentioned by 15% of respondents',
  'Feature requests for mobile app integration appear in 23% of responses'
]

const recommendations = [
  'Investigate and optimize server performance during peak traffic times',
  'Prioritize mobile app development based on user demand',
  'Continue iterating on UI/UX as it's a key differentiator',
  'Consider implementing a feature voting system for user requests'
]

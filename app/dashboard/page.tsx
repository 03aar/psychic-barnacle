'use client'

import Link from 'next/link'
import { Plus, TrendingUp, Users, Eye, Heart } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">
          Welcome back!
        </h1>
        <p className="text-white/70 text-lg">
          Here's what's happening with your feedback experiences.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="glass-dark border-white/10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/50 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-white mt-2">
                    {stat.value}
                  </p>
                  <p className="text-green-400 text-sm mt-2 flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    {stat.change}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <Link href="/dashboard/create">
          <Card className="glass-dark border-white/10 hover:border-white/30 smooth-transition cursor-pointer group">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Create with AI
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-white/70 mb-4">
                Describe your feedback need in one sentence and let AI build the
                entire experience for you.
              </p>
              <Button className="gradient-primary text-white group-hover:scale-105 smooth-transition">
                Start Creating
                <Plus className="ml-2 w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/dashboard/experiences/new">
          <Card className="glass-dark border-white/10 hover:border-white/30 smooth-transition cursor-pointer group">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Build from Scratch
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-white/70 mb-4">
                Use our visual builder to craft every detail of your feedback
                experience with full control.
              </p>
              <Button
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 group-hover:scale-105 smooth-transition"
              >
                Open Builder
                <Plus className="ml-2 w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Recent Experiences */}
      <Card className="glass-dark border-white/10">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-white">Recent Experiences</CardTitle>
            <Link href="/dashboard/experiences">
              <Button variant="ghost" className="text-white hover:bg-white/10">
                View All
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentExperiences.map((exp, i) => (
              <Link key={i} href={`/dashboard/experiences/${exp.id}`}>
                <div className="flex items-center justify-between p-4 rounded-lg glass hover:bg-white/5 smooth-transition">
                  <div className="flex-1">
                    <h3 className="text-white font-medium">{exp.title}</h3>
                    <p className="text-white/50 text-sm">{exp.type}</p>
                  </div>
                  <div className="flex items-center gap-6 text-sm">
                    <div className="text-white/70">
                      <Eye className="w-4 h-4 inline mr-1" />
                      {exp.views}
                    </div>
                    <div className="text-white/70">
                      <Users className="w-4 h-4 inline mr-1" />
                      {exp.responses}
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs ${
                      exp.status === 'published'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {exp.status}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

const stats = [
  { label: 'Total Responses', value: '2,847', change: '+12.5%', icon: Users },
  { label: 'Total Views', value: '8,392', change: '+8.2%', icon: Eye },
  { label: 'Avg. Completion', value: '87%', change: '+3.1%', icon: TrendingUp },
  { label: 'Satisfaction', value: '4.8', change: '+0.3', icon: Heart },
]

const recentExperiences = [
  {
    id: '1',
    title: 'Product Feedback Survey',
    type: 'Customer Feedback',
    views: 342,
    responses: 89,
    status: 'published'
  },
  {
    id: '2',
    title: 'Event Registration',
    type: 'Event',
    views: 156,
    responses: 42,
    status: 'published'
  },
  {
    id: '3',
    title: 'Employee Satisfaction',
    type: 'Survey',
    views: 89,
    responses: 12,
    status: 'draft'
  },
]

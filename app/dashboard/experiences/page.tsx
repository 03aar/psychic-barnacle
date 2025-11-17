'use client'

import Link from 'next/link'
import { Plus, Eye, Users, MoreVertical, Copy, Trash2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function ExperiencesPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Experiences</h1>
          <p className="text-white/70 text-lg">
            Manage your feedback experiences
          </p>
        </div>
        <Link href="/dashboard/create">
          <Button className="gradient-primary text-white">
            <Plus className="mr-2 w-4 h-4" />
            Create New
          </Button>
        </Link>
      </div>

      {/* Experiences Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {experiences.map((exp) => (
          <Card key={exp.id} className="glass-dark border-white/10 hover:border-white/20 smooth-transition group">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-white font-semibold text-lg mb-1">{exp.title}</h3>
                  <p className="text-white/50 text-sm">{exp.type}</p>
                </div>
                <button className="text-white/50 hover:text-white">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center gap-4 text-sm text-white/70">
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {exp.views}
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {exp.responses}
                </div>
              </div>

              <div className={`px-3 py-1 rounded-full text-xs w-fit ${
                exp.status === 'published'
                  ? 'bg-green-500/20 text-green-400'
                  : 'bg-yellow-500/20 text-yellow-400'
              }`}>
                {exp.status}
              </div>

              <div className="flex gap-2 pt-2 opacity-0 group-hover:opacity-100 smooth-transition">
                <Link href={`/dashboard/experiences/${exp.id}`} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full border-white/20 text-white hover:bg-white/10">
                    Edit
                  </Button>
                </Link>
                <Button variant="ghost" size="icon" className="text-white/70 hover:bg-white/10">
                  <Copy className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="text-red-400 hover:bg-red-500/10">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

const experiences = [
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
    title: 'Event Registration Form',
    type: 'Event',
    views: 156,
    responses: 42,
    status: 'published'
  },
  {
    id: '3',
    title: 'Employee Satisfaction Survey',
    type: 'Internal Survey',
    views: 89,
    responses: 12,
    status: 'draft'
  },
  {
    id: '4',
    title: 'NPS Survey',
    type: 'Customer Satisfaction',
    views: 523,
    responses: 178,
    status: 'published'
  },
  {
    id: '5',
    title: 'Feature Request Form',
    type: 'Product Feedback',
    views: 234,
    responses: 67,
    status: 'published'
  },
  {
    id: '6',
    title: 'Onboarding Survey',
    type: 'User Experience',
    views: 45,
    responses: 8,
    status: 'draft'
  },
]

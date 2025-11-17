'use client'

import { ExperienceViewer } from '@/components/experience/experience-viewer'
import { defaultGenome } from '@/components/experience/brand-genome-engine'

export default function DemoPage() {
  const demoExperience = {
    id: 'demo',
    title: 'Product Feedback Survey',
    description: 'Help us improve your experience',
    questions: [
      {
        id: '1',
        title: 'How would you rate your overall experience?',
        description: 'Select the emoji that best represents your feeling',
        type: 'emoji',
        required: true
      },
      {
        id: '2',
        title: 'On a scale of 0-10, how likely are you to recommend us?',
        description: 'This is our Net Promoter Score',
        type: 'slider',
        options: {
          min: 0,
          max: 10,
          minLabel: 'Not likely',
          maxLabel: 'Very likely'
        },
        required: true
      },
      {
        id: '3',
        title: 'What do you like most about our product?',
        description: 'Share your thoughts with us',
        type: 'multiline',
        required: false
      },
      {
        id: '4',
        title: 'Which features are most important to you?',
        description: 'Select all that apply',
        type: 'multiple',
        options: {
          choices: [
            'Easy to use interface',
            'Fast performance',
            'Great design',
            'Reliable support',
            'Regular updates'
          ]
        },
        required: false
      },
      {
        id: '5',
        title: 'How would you improve our product?',
        type: 'multiline',
        required: false
      }
    ],
    genome: defaultGenome,
    rewardEnabled: true,
    rewardConfig: {
      type: 'discount',
      title: '20% Off Your Next Purchase!',
      description: 'Thank you for your valuable feedback',
      code: 'FEEDBACK20'
    }
  }

  const handleComplete = (responses: any[]) => {
    console.log('Demo responses:', responses)
  }

  return <ExperienceViewer experience={demoExperience} onComplete={handleComplete} />
}

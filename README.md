# Looply

> **AI-Powered Feedback Experience Platform**
> Replace traditional forms with immersive, brand-adaptive experiences that respond to sentiment in real-time.

![Looply](https://img.shields.io/badge/Built%20with-Next.js%2014-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React Three Fiber](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=for-the-badge&logo=openai&logoColor=white)

## ✨ Features

### 🎨 Brand Genome Engine
- **AI-Powered Brand Analysis**: Upload your logo and watch AI generate a living, breathing environment
- **Dynamic Color Extraction**: Automatically extracts and applies your brand colors
- **Personality Detection**: Identifies brand personality traits (professional, playful, warm, cool, energetic, calm)
- **Adaptive Visuals**: Creates custom particle effects, gradients, and atmospheric depth

### 🌊 Immersive WebGL Experiences
- **Real-time 3D Environments**: Built with Three.js and React Three Fiber
- **Sentiment-Reactive Visuals**: Environment adapts to user emotions (positive, neutral, negative)
- **Organic Motion**: Smooth, natural animations with cinematic transitions
- **Atmospheric Particles**: Dynamic particle systems that respond to brand personality

### 📝 Multi-Modal Input Types
- **Text Input**: Single-line and multi-line text responses
- **Slider**: Numeric scale with customizable ranges
- **Rating**: Star ratings and emoji scales
- **Multiple Choice**: Single and multi-select options
- **File Upload**: Support for images, documents, and more
- **Voice Input**: Speech-to-text capability (Web Speech API)
- **Emoji Scale**: Emotional response collection

### 🎁 Reward Engine
- **Cinematic Reveals**: Stunning reveal animations with confetti effects
- **Multiple Reward Types**: Discounts, downloads, links, or custom text
- **Branded Experience**: Rewards match your brand's visual theme
- **Completion Incentives**: Increase response rates with compelling rewards

### 🤖 AI-Powered Features
- **Single Prompt Generator**: Create entire experiences from one natural language sentence
- **Automatic Question Generation**: AI suggests relevant questions based on your goal
- **Logic Routing**: Smart conditional logic based on responses
- **Sentiment Analysis**: Real-time emotion detection in text responses

### 📊 Insights Center
- **Sentiment Heatmaps**: Visualize emotional trends over time
- **Topic Clusters**: AI-powered theme extraction from responses
- **Trend Analysis**: Track response patterns and completion rates
- **AI-Generated Summaries**: Key findings and recommendations
- **Response Analytics**: Views, completions, and engagement metrics

### 🎯 Experience Builder
- **Drag-and-Drop Interface**: Intuitive visual builder
- **Live Preview**: See changes in real-time
- **Question Library**: Pre-built question templates
- **Conditional Logic**: Show/hide questions based on answers
- **Custom Validation**: Set rules for required fields and formats

### 🎨 Brand World Editor
- **Color Customization**: Full control over brand colors
- **Motion Controls**: Adjust animation speed and style
- **Particle Settings**: Configure particle count and behavior
- **Atmospheric Depth**: Control visual depth and layering
- **Sound Settings**: Optional audio feedback (coming soon)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- PostgreSQL database
- OpenAI API key

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/looply.git
cd looply
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` and add your credentials:
```env
OPENAI_API_KEY=your_openai_api_key_here
DATABASE_URL="postgresql://user:password@localhost:5432/looply?schema=public"
NEXTAUTH_SECRET=your_secret_here
NEXTAUTH_URL=http://localhost:3000
```

4. **Set up the database**
```bash
npx prisma db push
```

5. **Run the development server**
```bash
npm run dev
```

6. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 Usage

### Creating an Experience with AI

1. Navigate to **Dashboard → Create with AI**
2. Describe your feedback need in plain language:
   ```
   "Create a product feedback survey for our mobile app with
   questions about usability, features, and satisfaction.
   Include a 20% discount code at the end."
   ```
3. Click **Generate Experience**
4. Review and customize the generated questions
5. Save and publish

### Building from Scratch

1. Go to **Dashboard → Experiences → New**
2. Add your experience details
3. Drag and drop questions
4. Configure the **Brand World** in the Design tab
5. Set up **Rewards** (optional)
6. Preview and publish

### Analyzing Responses

1. Navigate to **Dashboard → Insights**
2. View sentiment breakdown and trends
3. Explore topic clusters and AI summaries
4. Export data or generate reports

## 🏗️ Architecture

```
looply/
├── app/                      # Next.js 14 App Router
│   ├── api/                 # API routes
│   │   ├── generate-experience/
│   │   └── experiences/
│   ├── dashboard/           # Dashboard pages
│   │   ├── create/         # AI generator
│   │   ├── experiences/    # Experience management
│   │   └── insights/       # Analytics
│   ├── demo/               # Demo experience
│   └── page.tsx            # Landing page
├── components/
│   ├── experience/         # Core experience components
│   │   ├── brand-genome-engine.tsx
│   │   ├── webgl-environment.tsx
│   │   ├── question-inputs.tsx
│   │   ├── experience-viewer.tsx
│   │   └── reward-reveal.tsx
│   └── ui/                 # UI components
├── lib/
│   ├── openai.ts           # AI integration
│   ├── prisma.ts           # Database client
│   └── utils.ts            # Utilities
├── prisma/
│   └── schema.prisma       # Database schema
└── public/                 # Static assets
```

## 🎯 Use Cases

- **Product Feedback**: Collect insights about features and usability
- **Event Registration**: Beautiful sign-up forms with custom branding
- **Employee Surveys**: Measure satisfaction and engagement
- **Customer Satisfaction**: NPS, CSAT, and CES surveys
- **Market Research**: Gather opinions and preferences
- **Onboarding Flows**: Welcome new users with interactive forms
- **Feature Requests**: Prioritize your product roadmap
- **Support Feedback**: Improve customer service quality

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **3D Graphics**: Three.js + React Three Fiber
- **Animations**: Framer Motion
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Database**: PostgreSQL + Prisma ORM
- **AI**: OpenAI GPT-4
- **Sentiment Analysis**: Natural language processing
- **Authentication**: NextAuth.js (optional)

## 🌟 Key Differentiators

### vs Traditional Form Builders (Typeform, Google Forms)

| Feature | Looply | Traditional Forms |
|---------|--------|-------------------|
| Visual Experience | Immersive 3D environments | Static pages |
| Brand Adaptation | AI-powered automatic styling | Manual theme configuration |
| Sentiment Detection | Real-time emotional analysis | None |
| Question Generation | AI-powered from single prompt | Manual creation only |
| Visual Reactivity | Adapts to user emotions | Static design |
| Insights | AI-powered summaries & clusters | Basic charts |
| Rewards | Cinematic reveal sequences | Basic thank you pages |

## 🔒 Security & Privacy

- All data encrypted in transit and at rest
- GDPR and CCPA compliant architecture
- Optional data anonymization
- Secure file upload handling
- Rate limiting on API endpoints
- SQL injection prevention via Prisma

## 📱 Responsive Design

Looply is fully responsive and works beautifully on:
- Desktop (1920px+)
- Laptop (1280px - 1920px)
- Tablet (768px - 1280px)
- Mobile (320px - 768px)

## ♿ Accessibility

- WCAG 2.1 AA compliant
- Keyboard navigation support
- Screen reader compatible
- Focus indicators
- Color contrast ratios
- ARIA labels

## 🚧 Roadmap

- [ ] Real-time collaboration
- [ ] Webhooks and integrations (Slack, Teams, Zapier)
- [ ] Advanced logic branching
- [ ] A/B testing
- [ ] Custom domains
- [ ] White-label options
- [ ] Mobile native apps
- [ ] Voice-first experiences
- [ ] Video responses
- [ ] Advanced analytics dashboard
- [ ] Export to PDF/CSV
- [ ] Email automation
- [ ] Multi-language support

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- OpenAI for GPT-4 API
- Three.js community
- Vercel for Next.js
- Prisma team
- All open-source contributors

## 💬 Support

- **Documentation**: [docs.looply.com](https://docs.looply.com)
- **Discord**: [Join our community](https://discord.gg/looply)
- **Email**: support@looply.com
- **Issues**: [GitHub Issues](https://github.com/yourusername/looply/issues)

## 📊 Stats

![GitHub stars](https://img.shields.io/github/stars/yourusername/looply?style=social)
![GitHub forks](https://img.shields.io/github/forks/yourusername/looply?style=social)
![GitHub issues](https://img.shields.io/github/issues/yourusername/looply)
![GitHub license](https://img.shields.io/github/license/yourusername/looply)

---

**Built with ❤️ by the Looply team**

[Website](https://looply.com) • [Demo](https://looply.com/demo) • [Documentation](https://docs.looply.com)

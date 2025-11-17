# Looply Features Documentation

Comprehensive guide to all features in the Looply platform.

## 🎨 Brand Genome Engine

The Brand Genome Engine is Looply's AI-powered system that analyzes your brand assets and generates a unique, immersive visual environment.

### How It Works

1. **Upload Brand Assets**
   - Logo (PNG, JPG, SVG)
   - Website URL (optional)
   - Brand guidelines (optional)

2. **AI Analysis**
   - Extracts dominant colors from logo
   - Identifies color relationships and harmonies
   - Analyzes typography and shapes
   - Determines brand personality traits
   - Suggests motion and animation styles

3. **Generation**
   - Creates color palette (3-5 colors)
   - Defines particle behavior
   - Sets animation speeds
   - Configures atmospheric effects
   - Generates gradient styles

### Customization Options

```typescript
{
  primaryColor: "#8B5CF6",
  secondaryColor: "#3B82F6",
  accentColor: "#10B981",
  motionStyle: "subtle" | "dynamic" | "energetic",
  particleCount: 300,
  gradientIntensity: 0.5,
  motionSpeed: 1.0,
  atmosphericDepth: 1.0
}
```

### Use Cases

- **Corporate Brands**: Professional, subtle motion
- **Creative Agencies**: Dynamic, energetic visuals
- **E-commerce**: Warm, inviting atmospheres
- **Tech Companies**: Cool, modern aesthetics

---

## 🌊 WebGL Experience Renderer

Real-time 3D environments powered by Three.js and React Three Fiber.

### Technical Architecture

```
WebGL Environment
├── Scene Management
│   ├── Lighting (ambient, point, directional)
│   ├── Camera controls
│   └── Post-processing effects
├── Particle System
│   ├── Dynamic particle generation
│   ├── Physics simulation
│   └── Color interpolation
├── Background Elements
│   ├── Animated gradients
│   ├── Distorted geometry
│   └── Floating shapes
└── Sentiment Reactivity
    ├── Color shifts
    ├── Motion changes
    └── Particle behavior
```

### Sentiment-Reactive System

The environment adapts to user emotions:

**Positive Sentiment**
- Brighter colors (1.2x intensity)
- Faster particle motion
- Upward floating direction
- Increased scale (1.1x)

**Neutral Sentiment**
- Default colors
- Normal motion speed
- Random floating
- Standard scale

**Negative Sentiment**
- Muted colors (0.7x intensity)
- Slower particle motion
- Downward drift
- Reduced scale (0.9x)

### Performance Optimization

- **LOD System**: Reduces complexity on low-end devices
- **Particle Culling**: Only renders visible particles
- **Frame Rate Adaptation**: Adjusts quality based on FPS
- **Memory Management**: Disposes unused geometries

---

## 📝 Multi-Modal Input Types

### 1. Text Input

**Single-line text**
```typescript
{
  type: "text",
  title: "What is your email?",
  validation: {
    pattern: "email",
    required: true
  }
}
```

**Multi-line text**
```typescript
{
  type: "multiline",
  title: "Share your feedback",
  validation: {
    minLength: 10,
    maxLength: 500
  }
}
```

### 2. Slider

Numeric range selection with visual feedback.

```typescript
{
  type: "slider",
  title: "Rate your satisfaction",
  options: {
    min: 0,
    max: 10,
    step: 1,
    minLabel: "Not satisfied",
    maxLabel: "Very satisfied"
  }
}
```

### 3. Rating

Star-based rating system.

```typescript
{
  type: "rating",
  title: "How many stars?",
  options: {
    max: 5  // or 10
  }
}
```

### 4. Choice (Single Select)

```typescript
{
  type: "choice",
  title: "Which plan do you prefer?",
  options: {
    choices: ["Free", "Pro", "Enterprise"]
  }
}
```

### 5. Multiple Choice

```typescript
{
  type: "multiple",
  title: "Select all that apply",
  options: {
    choices: ["Feature A", "Feature B", "Feature C"],
    min: 1,  // optional
    max: 3   // optional
  }
}
```

### 6. Emoji Scale

Emotional response collection.

```typescript
{
  type: "emoji",
  title: "How do you feel?",
  // Uses: 😄 😊 😐 😕 😢
}
```

### 7. File Upload

```typescript
{
  type: "file",
  title: "Upload your screenshot",
  options: {
    accept: "image/*",
    maxSize: 5242880,  // 5MB in bytes
    multiple: false
  }
}
```

### 8. Voice Input

Speech-to-text using Web Speech API.

```typescript
{
  type: "voice",
  title: "Tell us more",
  options: {
    language: "en-US",
    maxDuration: 60  // seconds
  }
}
```

---

## 🎁 Reward Engine

Create memorable completion experiences with cinematic reveals.

### Reward Types

#### 1. Discount Code
```typescript
{
  type: "discount",
  title: "20% Off Your Next Purchase!",
  description: "Thank you for your feedback",
  code: "FEEDBACK20"
}
```

#### 2. Download
```typescript
{
  type: "download",
  title: "Download Your Free Guide",
  description: "As a thank you...",
  link: "https://example.com/guide.pdf"
}
```

#### 3. Link
```typescript
{
  type: "link",
  title: "Claim Your Reward",
  description: "Visit our special offer page",
  link: "https://example.com/offer"
}
```

#### 4. Custom Text
```typescript
{
  type: "text",
  title: "Thank You!",
  value: "Your feedback helps us improve..."
}
```

### Animation Sequence

1. **Initial State**: Hidden, scaled to 0
2. **Entry** (0.8s): Rotate + scale animation
3. **Icon Reveal** (0.6s): Spring animation
4. **Content Fade** (0.5s): Opacity + slide up
5. **Confetti** (2s): Particle explosion
6. **Action Button** (0.3s): Fade in with delay

---

## 🤖 Single Prompt Generator

Create complete experiences from natural language.

### How It Works

1. **User Input**
   ```
   "Create a product feedback survey for our mobile app with
   questions about usability, features, and satisfaction.
   Include NPS and a discount code reward."
   ```

2. **AI Processing**
   - Parses intent and requirements
   - Identifies question types needed
   - Structures logical flow
   - Generates question text
   - Configures validation rules
   - Sets up reward (if mentioned)

3. **Output**
   ```json
   {
     "title": "Mobile App Feedback Survey",
     "type": "feedback",
     "questions": [
       {
         "title": "How easy is the app to use?",
         "type": "rating"
       },
       {
         "title": "What features do you use most?",
         "type": "multiple"
       },
       {
         "title": "How likely are you to recommend us?",
         "type": "slider",
         "options": { "min": 0, "max": 10 }
       }
     ],
     "rewardEnabled": true,
     "rewardConfig": {
       "type": "discount",
       "code": "APP20"
     }
   }
   ```

### Example Prompts

**Event Registration**
```
"Create an event registration form for our tech conference with
dietary preferences, session interests, and t-shirt size"
```

**Employee Survey**
```
"Build an employee satisfaction survey with questions about
work environment, management, and company culture"
```

**Customer Feedback**
```
"Make a customer service feedback form with emoji ratings
and follow-up questions based on sentiment"
```

---

## 📊 Insights Center

AI-powered analytics with emotional intelligence.

### 1. Sentiment Analysis

**Real-time Processing**
- Analyzes text responses using NLP
- Scores from -5 (very negative) to +5 (very positive)
- Classifies as positive, neutral, or negative
- Tracks sentiment trends over time

**Sentiment Heatmap**
- Daily/weekly/monthly views
- Color-coded visualization
- Trend indicators
- Comparative analysis

### 2. Topic Clustering

**AI-Powered Extraction**
- Identifies common themes
- Groups similar responses
- Extracts keywords
- Ranks by frequency

**Example Output**
```typescript
{
  name: "User Experience",
  mentions: 342,
  keywords: ["easy to use", "intuitive", "navigation"],
  sentiment: "positive"
}
```

### 3. Response Trends

- Completion rate over time
- Drop-off analysis
- Peak activity periods
- Device breakdown
- Geographic distribution

### 4. AI-Generated Summaries

**Key Findings**
- Top 3-5 insights
- Statistical significance
- Trend direction
- Comparative metrics

**Recommendations**
- Actionable suggestions
- Priority ranking
- Implementation difficulty
- Expected impact

---

## 🎯 Experience Builder

Visual interface for crafting experiences with precision control.

### Builder Interface

**Question Management**
- Drag-and-drop reordering
- Duplicate questions
- Delete with confirmation
- Bulk operations

**Question Configuration**
- Title and description
- Input type selection
- Required field toggle
- Validation rules
- Logic routing

**Live Preview**
- Real-time updates
- Mobile/desktop views
- Test mode
- Share preview link

### Logic Routing

**Conditional Display**
```typescript
{
  logicRules: [
    {
      condition: "question1 === 'Yes'",
      action: "show",
      target: "question3"
    }
  ]
}
```

**Skip Logic**
```typescript
{
  logicRules: [
    {
      condition: "question2 > 7",
      action: "skip_to",
      target: "question10"
    }
  ]
}
```

---

## 🎨 Brand World Editor

Fine-tune your immersive environment.

### Visual Controls

**Color Management**
- Primary, secondary, accent colors
- Custom color picker
- Brand palette import
- Color harmony suggestions

**Motion Settings**
- Speed: 0.5x - 2.0x
- Style: subtle, dynamic, energetic
- Easing curves
- Direction control

**Particle System**
- Count: 100 - 2000
- Size: 0.05 - 0.3
- Opacity: 0.3 - 1.0
- Behavior patterns

**Atmosphere**
- Depth: 0 - 2.0
- Fog density
- Lighting intensity
- Background gradient

### Presets

**Professional**
- Muted colors
- Subtle motion
- Low particle count
- Clean gradients

**Creative**
- Vibrant colors
- Dynamic motion
- High particle count
- Bold gradients

**Minimal**
- Monochromatic
- Slow motion
- Few particles
- Simple background

---

## 🔄 Real-time Collaboration (Coming Soon)

- Multi-user editing
- Live cursors
- Change history
- Comment threads
- Version control

---

## 🔌 Integrations (Coming Soon)

### Native Integrations
- Slack notifications
- Microsoft Teams
- Zapier webhooks
- Make.com scenarios

### API Access
- RESTful API
- GraphQL endpoint
- Webhooks
- SDKs (JS, Python, Ruby)

---

## 📱 Mobile Experience

**Responsive Design**
- Touch-optimized inputs
- Swipe navigation
- Reduced particle count
- Simplified visuals

**Progressive Web App**
- Offline support
- Home screen installation
- Push notifications
- Background sync

---

## ♿ Accessibility Features

- WCAG 2.1 AA compliant
- Keyboard navigation
- Screen reader support
- High contrast mode
- Focus indicators
- Skip links
- ARIA labels
- Reduced motion option

---

For more information, visit our [documentation](https://docs.looply.com) or [contact support](mailto:support@looply.com).

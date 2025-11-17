# Looply Setup Guide

Complete guide to setting up Looply for development and production.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Development Setup](#development-setup)
- [Database Configuration](#database-configuration)
- [Environment Variables](#environment-variables)
- [OpenAI Configuration](#openai-configuration)
- [Running the Application](#running-the-application)
- [Production Deployment](#production-deployment)
- [Troubleshooting](#troubleshooting)

## Prerequisites

### Required Software

1. **Node.js 18+**
   ```bash
   node --version  # Should be 18.0.0 or higher
   ```
   Download from [nodejs.org](https://nodejs.org/)

2. **PostgreSQL 14+**
   ```bash
   psql --version  # Should be 14.0 or higher
   ```
   Download from [postgresql.org](https://www.postgresql.org/download/)

3. **Git**
   ```bash
   git --version
   ```

### Required Accounts

1. **OpenAI Account**
   - Sign up at [platform.openai.com](https://platform.openai.com/)
   - Generate an API key from the dashboard
   - Ensure you have credits available

2. **Database Provider** (for production)
   - [Vercel Postgres](https://vercel.com/storage/postgres)
   - [Supabase](https://supabase.com/)
   - [Railway](https://railway.app/)
   - Or host your own PostgreSQL

## Development Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/looply.git
cd looply
```

### 2. Install Dependencies

Choose your preferred package manager:

```bash
# npm
npm install

# yarn
yarn install

# pnpm
pnpm install
```

### 3. Set Up Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` with your actual values:

```env
# OpenAI API Key
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxx

# Database URL
DATABASE_URL="postgresql://postgres:password@localhost:5432/looply?schema=public"

# NextAuth (if using authentication)
NEXTAUTH_SECRET=your-secret-here-use-openssl-rand-base64-32
NEXTAUTH_URL=http://localhost:3000

# Optional: File Storage (AWS S3)
AWS_ACCESS_KEY_ID=your-aws-access-key
AWS_SECRET_ACCESS_KEY=your-aws-secret-key
AWS_REGION=us-east-1
AWS_S3_BUCKET=looply-uploads
```

## Database Configuration

### Local PostgreSQL Setup

1. **Install PostgreSQL** (if not already installed)
   ```bash
   # macOS (Homebrew)
   brew install postgresql@14
   brew services start postgresql@14

   # Ubuntu/Debian
   sudo apt-get install postgresql-14
   sudo systemctl start postgresql

   # Windows
   # Download installer from postgresql.org
   ```

2. **Create Database**
   ```bash
   # Access PostgreSQL
   psql postgres

   # Create database and user
   CREATE DATABASE looply;
   CREATE USER looplyuser WITH PASSWORD 'your-password';
   GRANT ALL PRIVILEGES ON DATABASE looply TO looplyuser;
   \q
   ```

3. **Update DATABASE_URL in .env**
   ```env
   DATABASE_URL="postgresql://looplyuser:your-password@localhost:5432/looply?schema=public"
   ```

### Cloud Database Setup (Recommended for Production)

#### Option 1: Vercel Postgres

1. Go to [vercel.com/storage](https://vercel.com/storage)
2. Create a new Postgres database
3. Copy the connection string
4. Add to your `.env`:
   ```env
   DATABASE_URL="your-vercel-postgres-url"
   ```

#### Option 2: Supabase

1. Create project at [supabase.com](https://supabase.com/)
2. Go to Project Settings → Database
3. Copy the connection string (Pooler)
4. Add to your `.env`

### Initialize Database Schema

Run Prisma migrations:

```bash
# Push schema to database
npx prisma db push

# (Optional) Open Prisma Studio to view data
npx prisma studio
```

## OpenAI Configuration

### Getting Your API Key

1. Go to [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Click "Create new secret key"
3. Copy the key (starts with `sk-proj-` or `sk-`)
4. Add to `.env`:
   ```env
   OPENAI_API_KEY=sk-proj-your-key-here
   ```

### Understanding API Usage

Looply uses OpenAI for:
- **Brand Genome Analysis**: GPT-4o (with vision) - ~$0.01 per logo analysis
- **Experience Generation**: GPT-4o - ~$0.02 per form generation
- **Insights Summaries**: GPT-4o-mini - ~$0.001 per summary

**Estimated monthly cost for 100 active users**: $5-15

### Rate Limits

- Default: 500 requests per day
- Can be increased by adding payment method
- Implement caching to reduce API calls

## Running the Application

### Development Mode

```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

### Available Scripts

```bash
# Development
npm run dev

# Build
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Database operations
npx prisma db push      # Push schema changes
npx prisma studio       # Open database GUI
npx prisma generate     # Generate Prisma Client
```

## Production Deployment

### Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Add Environment Variables**
   - Go to your project settings on Vercel
   - Add all variables from `.env`
   - Redeploy

4. **Set up Postgres**
   - Add Vercel Postgres from the Storage tab
   - Environment variables will be auto-configured

### Docker Deployment

1. **Build Docker image**
   ```bash
   docker build -t looply .
   ```

2. **Run container**
   ```bash
   docker run -p 3000:3000 \
     -e DATABASE_URL="your-db-url" \
     -e OPENAI_API_KEY="your-key" \
     looply
   ```

### Manual Deployment (VPS)

1. **Set up server** (Ubuntu example)
   ```bash
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs

   # Install PM2
   sudo npm install -g pm2

   # Clone and setup
   git clone your-repo
   cd looply
   npm install
   npm run build
   ```

2. **Start with PM2**
   ```bash
   pm2 start npm --name "looply" -- start
   pm2 save
   pm2 startup
   ```

3. **Set up Nginx** (optional)
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

## Troubleshooting

### Common Issues

#### 1. Database Connection Error

**Error**: `Can't reach database server`

**Solution**:
```bash
# Check PostgreSQL is running
sudo systemctl status postgresql

# Test connection
psql -h localhost -U postgres -d looply

# Verify DATABASE_URL in .env
```

#### 2. OpenAI API Error

**Error**: `Invalid API key`

**Solution**:
- Verify key in `.env` starts with `sk-`
- Check key is active on OpenAI dashboard
- Ensure billing is set up

#### 3. Prisma Client Not Generated

**Error**: `@prisma/client did not initialize yet`

**Solution**:
```bash
npx prisma generate
npm run dev
```

#### 4. Build Errors with Three.js

**Error**: Module not found errors

**Solution**:
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run dev
```

#### 5. Port Already in Use

**Error**: `Port 3000 is already in use`

**Solution**:
```bash
# Find and kill process
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### Performance Optimization

1. **Enable caching for AI responses**
   - Store generated experiences
   - Cache brand genome analyses

2. **Optimize 3D rendering**
   - Reduce particle count on mobile
   - Implement LOD (Level of Detail)

3. **Database indexing**
   ```sql
   CREATE INDEX idx_experience_workspace ON Experience(workspaceId);
   CREATE INDEX idx_response_experience ON Response(experienceId);
   ```

### Getting Help

- **Documentation**: Check README.md and docs
- **GitHub Issues**: Search existing issues
- **Community**: Join Discord server
- **Email**: support@looply.com

## Next Steps

After setup is complete:

1. ✅ Visit [http://localhost:3000](http://localhost:3000)
2. ✅ Try the demo at `/demo`
3. ✅ Create your first experience at `/dashboard/create`
4. ✅ Explore the Brand World Editor
5. ✅ View analytics in Insights

Enjoy building with Looply! 🎉

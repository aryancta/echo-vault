# EchoVault

> Rediscover lost ideas, memories, and connections in a living constellation.

![EchoVault Banner](public/og-image.png)

## Overview

EchoVault transforms scattered digital fragments into a living constellation where forgotten ideas resurface at just the right moment. Students, creators, and knowledge workers constantly save screenshots, links, voice notes, and ideas, but struggle to rediscover their value when needed. EchoVault solves this through contextual rediscovery powered by intelligent timing and semantic connections.

**Key Innovation:** Instead of searching for lost content, EchoVault proactively surfaces meaningful fragments when context suggests they matter most. The constellation metaphor transforms saved items into an explorable living map of memory.

## Features

### 🌟 **Core Rediscovery Loop**
- **Capture Everything**: Save text, links, images, and voice notes with automatic tagging and summarization
- **Smart Rediscovery**: Context-aware cards resurface forgotten content at the optimal moment
- **Visual Connections**: Explore your knowledge as a beautiful constellation where related ideas cluster and glow

### 🎯 **Contextual Intelligence**
- Semantic similarity scoring finds connections between related fragments
- Time-based resurfacing based on optimal retention curves  
- Importance weighting prioritizes valuable content
- Mock AI service provides deterministic summarization and tagging

### 🔭 **Constellation Visualization**
- Interactive canvas with floating nodes representing fragments
- Connection lines show semantic relationships
- Filters for type, status, and timeframe
- Node size reflects importance, glow indicates recency

### 📚 **Complete User Journey**
- **Landing Page**: Marketing introduction with feature showcase
- **Onboarding**: Guided setup for personalized experience
- **Dashboard**: Activity overview with rediscovery feed
- **Search**: Memory recovery with ranked results
- **Timeline**: Reflection on capture and rediscovery history
- **Research**: Design process documentation

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui with cosmic design system
- **Animations**: Framer Motion for smooth interactions
- **Database**: SQLite with Prisma ORM
- **AI**: Local mock service with pluggable LLM adapter
- **Deployment**: Docker with single-container setup

## Quick Start

### Using Docker (Recommended)

```bash
# Clone the repository
git clone <repository-url>
cd echo-vault

# Build and run with Docker
docker build -t echo-vault .
docker run -p 3000:3000 echo-vault
```

Or using docker-compose:

```bash
docker-compose up --build
```

### Local Development

```bash
# Install dependencies
npm install

# Set up the database
npx prisma db push
npm run db:seed

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
echo-vault/
├── src/
│   ├── app/                    # Next.js app router pages
│   │   ├── api/               # API routes
│   │   ├── dashboard/         # Main dashboard
│   │   ├── vault/             # Constellation visualization
│   │   ├── rediscover/        # Rediscovery feed
│   │   ├── search/            # Memory recovery
│   │   ├── timeline/          # Activity timeline
│   │   └── research/          # Design process
│   ├── components/            # React components
│   │   ├── ui/               # shadcn/ui components
│   │   ├── landing/          # Landing page sections
│   │   ├── vault/            # Constellation components
│   │   └── ...               # Feature-specific components
│   ├── lib/                  # Utility libraries
│   │   ├── db.ts            # Prisma client
│   │   ├── similarity.ts    # Content similarity scoring
│   │   ├── mock-ai.ts       # Deterministic AI service
│   │   ├── rediscovery.ts   # Rediscovery engine
│   │   └── ...              # Other utilities
│   └── hooks/               # React hooks
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.ts             # Demo data
├── public/                 # Static assets
└── ...                    # Config files
```

## API Endpoints

### Fragments
- `GET /api/fragments` - List fragments with filtering
- `POST /api/fragments` - Create new fragment
- `GET /api/fragments/:id` - Get fragment details
- `PATCH /api/fragments/:id` - Update fragment
- `DELETE /api/fragments/:id` - Archive fragment

### Rediscovery
- `GET /api/rediscoveries` - Get rediscovery cards
- `POST /api/rediscoveries/:id/action` - Perform action on card

### Other
- `GET /api/search` - Search fragments
- `GET /api/timeline` - Get timeline events
- `GET /api/research` - Get research insights
- `GET /api/health` - Health check

## Design Process

EchoVault was built with extensive user research and iterative design:

### Key Insights
- **89%** of users save content they never revisit
- Context matters more than search for rediscovery
- Visual organization reduces cognitive load
- Gentle interruptions work better than aggressive notifications

### Major Iterations
1. **From Folders to Constellation**: Moved from hierarchical organization to spatial metaphor
2. **Smart Timing**: Context-aware resurfacing replaced random notifications  
3. **Calm Aesthetics**: Soft cosmic palette replaced harsh neon colors
4. **Progressive Onboarding**: Simplified from 7 steps to 3 essential questions

Visit `/research` in the app to explore the complete design process.

## Demo Data

The application includes comprehensive seed data:
- 19 realistic fragments across all types
- 12 semantic relationships between fragments
- 6 contextual rediscovery cards
- 10 timeline events showing user journey
- Research insights and design iterations

## Contributing

This is a hackathon project built to demonstrate contextual content rediscovery. The codebase includes:
- Complete TypeScript implementation
- Comprehensive component library
- Full API with validation
- Responsive design system
- Docker deployment setup

## Architecture Decisions

### Mock AI Service
- Deterministic algorithms avoid external API dependencies
- Keyword extraction and similarity scoring work offline
- Pluggable design allows future LLM integration

### SQLite Database
- Single-file database simplifies deployment
- Prisma ORM provides type safety
- Suitable for personal knowledge management scale

### Constellation Metaphor
- Canvas-based visualization using HTML5
- Force-directed layout with semantic clustering
- Interactive nodes with connection highlighting

## Author

**Aryan Choudhary**  
Email: aryancta@gmail.com

Built for hackathon submission showcasing user-centered design and full-stack development.

## License

This project is built as a demonstration of contextual rediscovery concepts and modern web development practices.
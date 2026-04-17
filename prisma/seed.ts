import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const sampleFragments = [
  {
    type: 'text',
    title: 'Building a Better Morning Routine',
    content: 'I want to create a morning routine that actually works for someone with ADHD. Key components: natural light exposure within 30 minutes of waking, movement before coffee, and something creative that doesn\'t require screens. Maybe journaling or sketching? The goal is to feel grounded and focused rather than reactive.',
    summary: 'Ideas for an ADHD-friendly morning routine focused on light, movement, and creative expression.',
    tags: 'productivity,adhd,morning routine,wellness',
  },
  {
    type: 'link',
    title: 'The Psychology of Design Systems',
    content: 'https://example.com/psychology-design-systems',
    summary: 'Research article exploring how design systems affect user cognition and team collaboration.',
    sourceUrl: 'https://example.com/psychology-design-systems',
    tags: 'design,psychology,systems thinking,ui',
  },
  {
    type: 'text',
    title: 'Project Constellation Idea',
    content: 'What if we could visualize knowledge as a living constellation? Each piece of information becomes a star, and the connections between related ideas form constellations. Over time, forgotten knowledge dims until it\'s rediscovered. The interface could feel like exploring space - calm, infinite, beautiful.',
    summary: 'Concept for visualizing knowledge as an interactive constellation of connected ideas.',
    tags: 'visualization,ui,space,knowledge management',
  },
  {
    type: 'image',
    title: 'Wireframe Sketch - Navigation Flow',
    content: 'Hand-drawn wireframe showing user flow from landing page through onboarding to main dashboard.',
    summary: 'Navigation flow wireframe with user journey mapping.',
    tags: 'wireframe,ux,navigation,sketch',
  },
  {
    type: 'text',
    title: 'Coffee Shop Conversation',
    content: 'Overheard someone talking about how they save links and screenshots but never look at them again. They said "I have this graveyard of good intentions on my phone." That phrase stuck with me - could be a tagline or design concept. The emotional resonance of lost potential.',
    summary: 'Overheard insight about digital hoarding and lost potential in saved content.',
    tags: 'insights,user research,emotions,digital hoarding',
  },
  {
    type: 'voice',
    title: 'Voice Note - Remote Work Struggles',
    content: 'Transcript: "I keep saving articles about remote work productivity but I never actually read them when I need them most. It\'s like having a medicine cabinet full of remedies but forgetting what treats what."',
    summary: 'Voice note about challenges with rediscovering relevant content.',
    tags: 'remote work,productivity,voice note,content discovery',
  },
  {
    type: 'link',
    title: 'Calm Technology Principles',
    content: 'https://example.com/calm-technology',
    summary: 'Mark Weiser\'s principles for designing technology that recedes into the background.',
    sourceUrl: 'https://example.com/calm-technology',
    tags: 'calm tech,design principles,philosophy',
  },
  {
    type: 'text',
    title: 'Dream Journal Entry',
    content: 'Had a vivid dream about being in a library where books rearranged themselves based on what I needed to know. The librarian said "Knowledge finds you when you\'re ready for it." Woke up thinking about serendipitous discovery in digital interfaces.',
    summary: 'Dream about adaptive knowledge discovery that inspired interface concepts.',
    tags: 'dreams,inspiration,serendipity,interface design',
  },
  {
    type: 'text',
    title: 'Interview Notes - Sarah, Product Designer',
    content: 'Sarah saves inspiration images and design patterns but struggles to find them later. She said "I take screenshots of beautiful interfaces but they just get buried in my camera roll. I wish they would resurface when I\'m working on similar problems." She wants contextual rediscovery, not just search.',
    summary: 'User interview highlighting need for contextual content resurfacing.',
    tags: 'user interview,product design,content discovery',
  },
  {
    type: 'link',
    title: 'The Extended Mind Thesis',
    content: 'https://example.com/extended-mind-thesis',
    summary: 'Philosophical exploration of how tools and technology become extensions of human cognition.',
    sourceUrl: 'https://example.com/extended-mind-thesis',
    tags: 'philosophy,cognition,extended mind,technology',
  },
  {
    type: 'text',
    title: 'Hackathon Project Brainstorm',
    content: 'Ideas for hackathon: 1) AI-powered mood tracker, 2) Collaborative playlist for remote teams, 3) Memory palace app for students, 4) Tool for rediscovering forgotten saved content. The last one feels most personal and needed.',
    summary: 'Hackathon project ideas with focus on content rediscovery.',
    tags: 'hackathon,brainstorming,project ideas',
  },
  {
    type: 'text',
    title: 'Color Palette Research',
    content: 'Deep space blues: #0D1117, #161B22, #21262D. Accent colors: Violet #8B5CF6, Cyan #06B6D4, Gold #F59E0B. The palette should evoke wonder and calm, not the harsh neons of typical dark themes. Think James Webb telescope imagery.',
    summary: 'Color palette research for cosmic-themed interface design.',
    tags: 'design,colors,space theme,ui',
  },
  {
    type: 'conversation',
    title: 'Slack Thread - Design Feedback',
    content: 'Alex: "The constellation metaphor is beautiful but might be too abstract"\nMe: "What if we start with familiar patterns and gradually reveal the cosmic interface?"\nSarah: "Like a progressive enhancement of the user\'s mental model"\nMe: "Exactly - meet them where they are, then elevate the experience"',
    summary: 'Design discussion about balancing metaphor with usability.',
    tags: 'design feedback,metaphor,usability,team discussion',
  },
  {
    type: 'text',
    title: 'Typography Research',
    content: 'Testing font pairings for the cosmic theme. Inter for body text - clean and readable. For headings, considering JetBrains Mono for a subtle tech feel or Playfair Display for elegance. The key is balancing wonder with clarity.',
    summary: 'Typography research balancing cosmic aesthetics with readability.',
    tags: 'typography,fonts,design,readability',
  },
  {
    type: 'image',
    title: 'Mood Board - Space Aesthetics',
    content: 'Collection of images: nebulae, constellation maps, aurora borealis, crystal formations, deep ocean bioluminescence. The common thread is natural phenomena that glow and connect.',
    summary: 'Visual mood board exploring natural patterns of connection and luminescence.',
    tags: 'mood board,space,aesthetics,inspiration',
  },
  {
    type: 'text',
    title: 'User Story Workshop',
    content: 'Core user story: "As a knowledge worker, I want my forgotten ideas to resurface at the right moment so that I can act on them before they disappear again." The emotional core is about lost potential and second chances.',
    summary: 'Primary user story focusing on timely rediscovery of forgotten content.',
    tags: 'user stories,product design,requirements',
  },
  {
    type: 'link',
    title: 'Spaced Repetition Research',
    content: 'https://example.com/spaced-repetition-memory',
    summary: 'Research on optimal timing intervals for memory retention and recall.',
    sourceUrl: 'https://example.com/spaced-repetition-memory',
    tags: 'memory,spaced repetition,learning,cognitive science',
  },
  {
    type: 'text',
    title: 'Animation Principles for Cosmic UI',
    content: 'Animations should feel like natural phenomena: gentle pulsing like heartbeats, smooth orbiting like planets, soft fading like stars appearing at dusk. Avoid jarring movements - everything should feel weightless and serene.',
    summary: 'Animation design principles inspired by natural cosmic phenomena.',
    tags: 'animation,ui,cosmic design,natural phenomena',
  },
  {
    type: 'text',
    title: 'Technical Architecture Notes',
    content: 'Using Next.js 14 with app router, SQLite for simplicity, Framer Motion for animations. Keep the AI layer pluggable - start with keyword similarity, add semantic search later. Priority is shipping a working prototype that feels magical.',
    summary: 'Technical decisions balancing complexity with deadline constraints.',
    tags: 'architecture,nextjs,sqlite,technical planning',
  }
]

const researchInsights = [
  {
    title: 'Digital Hoarding is Universal',
    detail: '89% of users save content "for later" but only 23% ever return to it. The gap between intention and action represents lost potential and growing digital anxiety.',
    source: 'survey',
    priority: 'high',
  },
  {
    title: 'Context Matters More Than Search',
    detail: 'Users can\'t remember what they saved, but they can remember why they saved it. Contextual resurfacing based on current activity is more effective than keyword search.',
    source: 'interview',
    priority: 'high',
  },
  {
    title: 'Emotional Connection to Forgotten Ideas',
    detail: 'When shown their forgotten content, users experience a mix of relief and regret. "I had completely forgotten about this!" followed by "I wish I had seen this when I needed it."',
    source: 'observation',
    priority: 'high',
  },
  {
    title: 'Visual Organization Reduces Cognitive Load',
    detail: 'Spatial arrangements help users understand relationships between ideas. Constellation metaphor tested 40% better than list-based interfaces for discovering connections.',
    source: 'interview',
    priority: 'medium',
  },
  {
    title: 'Gentle Interruptions Work Better',
    detail: 'Users prefer subtle notifications about resurfaced content over aggressive reminders. The goal is serendipitous discovery, not forced productivity.',
    source: 'survey',
    priority: 'medium',
  },
]

const iterationNotes = [
  {
    title: 'From File Manager to Constellation',
    before: 'Initial design used folder-based organization with tags and filters - felt too much like existing tools.',
    after: 'Switched to constellation metaphor where fragments float in space and cluster by similarity - immediately more engaging.',
    reason: 'Users testing the folder approach said "this feels like everything else." The space metaphor sparked curiosity and exploration.',
  },
  {
    title: 'Timing of Rediscovery Cards',
    before: 'Random resurfacing based on recency - users felt interrupted and content seemed irrelevant.',
    after: 'Context-aware resurfacing tied to current activity, time of day, and similarity to recent saves.',
    reason: 'Interview feedback showed users want "smart timing" not "random timing." Content should feel relevant to their current mindset.',
  },
  {
    title: 'Reduced Color Intensity',
    before: 'Bright neon colors inspired by sci-fi aesthetics - tested as "too aggressive" and "hard to focus."',
    after: 'Softer cosmic palette with deep blues and gentle glows - users described it as "calming" and "premium."',
    reason: 'The product needs to feel emotionally supportive, not overwhelming. Trust comes from calm, not excitement.',
  },
  {
    title: 'Simplified Onboarding Flow',
    before: 'Seven-step onboarding collecting detailed preferences, fragment types, notification settings, and usage patterns.',
    after: 'Three-step onboarding focusing on fragment types, resurfacing frequency, and showing immediate value.',
    reason: 'Users abandoned the long onboarding. Show value quickly, then collect preferences gradually through usage.',
  },
]

async function main() {
  console.log('🌱 Starting seed process...')

  // Create default user profile
  const user = await prisma.userProfile.create({
    data: {
      name: 'Demo User',
      email: 'demo@echovault.com',
      theme: 'dark',
      resurfacingFrequency: 'daily',
      preferredFragmentTypes: 'text,link,image,voice,conversation',
      onboardingCompleted: true,
    },
  })

  console.log('✅ Created user profile')

  // Create fragments
  const fragments = []
  for (const fragmentData of sampleFragments) {
    const fragment = await prisma.fragment.create({
      data: {
        ...fragmentData,
        userId: user.id,
        importanceScore: Math.random() * 0.5 + 0.3, // 0.3-0.8
        resurfacingScore: Math.random() * 0.5 + 0.2, // 0.2-0.7
        capturedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), // Last 30 days
        lastSeenAt: Math.random() > 0.3 ? new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000) : null,
      },
    })
    fragments.push(fragment)
  }

  console.log(`✅ Created ${fragments.length} fragments`)

  // Create fragment relations (connections)
  const relations = [
    // Morning routine + wellness fragments
    { source: 0, target: 5, type: 'shared_topic', reason: 'Both relate to daily productivity struggles' },
    { source: 0, target: 8, type: 'shared_topic', reason: 'Both discuss personal productivity challenges' },
    
    // Design and UI fragments
    { source: 1, target: 2, type: 'shared_topic', reason: 'Both explore design system concepts' },
    { source: 2, target: 11, type: 'shared_topic', reason: 'Both discuss visual design and color systems' },
    { source: 11, target: 13, type: 'shared_topic', reason: 'Both focus on design aesthetics and typography' },
    { source: 14, target: 11, type: 'shared_topic', reason: 'Both explore cosmic visual aesthetics' },
    
    // Research and insights
    { source: 4, target: 8, type: 'shared_topic', reason: 'Both contain user research insights' },
    { source: 8, target: 15, type: 'shared_topic', reason: 'Both relate to user story development' },
    
    // Technical and project planning
    { source: 10, target: 18, type: 'same_project', reason: 'Both relate to hackathon project planning' },
    { source: 2, target: 10, type: 'same_project', reason: 'Constellation idea connects to hackathon brainstorm' },
    
    // Philosophy and cognition
    { source: 6, target: 9, type: 'shared_topic', reason: 'Both explore technology and human cognition' },
    { source: 7, target: 16, type: 'shared_topic', reason: 'Both discuss memory and learning principles' },
  ]

  for (const relation of relations) {
    await prisma.fragmentRelation.create({
      data: {
        sourceFragmentId: fragments[relation.source].id,
        targetFragmentId: fragments[relation.target].id,
        relationType: relation.type,
        score: Math.random() * 0.4 + 0.6, // 0.6-1.0
        reason: relation.reason,
      },
    })
  }

  console.log(`✅ Created ${relations.length} fragment relations`)

  // Create rediscovery cards
  const rediscoveryCards = [
    {
      fragmentIndex: 2,
      headline: 'Perfect timing for your hackathon project',
      reason: 'You saved this constellation idea 3 weeks ago, and now you\'re actively working on project planning. The visual metaphor could be the key differentiator you\'re looking for.',
      confidence: 0.85,
      status: 'pending',
    },
    {
      fragmentIndex: 4,
      headline: 'Remember this insight about digital hoarding?',
      reason: 'This observation about "graveyards of good intentions" captures the emotional core of your target users. Perfect for explaining the problem in your pitch.',
      confidence: 0.78,
      status: 'pending',
    },
    {
      fragmentIndex: 11,
      headline: 'Your color research is ready to use',
      reason: 'You spent time researching this cosmic color palette, and it aligns perfectly with your current design direction. Time to implement it.',
      confidence: 0.72,
      status: 'opened',
    },
    {
      fragmentIndex: 0,
      headline: 'Build better routines with ADHD insights',
      reason: 'You\'ve been struggling with morning productivity lately. This routine framework you saved might be exactly what you need right now.',
      confidence: 0.68,
      status: 'snoozed',
    },
    {
      fragmentIndex: 16,
      headline: 'Animation principles for your UI',
      reason: 'You\'re implementing the constellation interface now, and these animation guidelines will help create the weightless, serene feeling you\'re aiming for.',
      confidence: 0.74,
      status: 'pending',
    },
    {
      fragmentIndex: 8,
      headline: 'User interview insights you forgot',
      reason: 'Sarah\'s quote about contextual discovery is the perfect validation for your rediscovery feature. Use it in your research section.',
      confidence: 0.81,
      status: 'saved_today',
    },
  ]

  for (const cardData of rediscoveryCards) {
    const fragment = fragments[cardData.fragmentIndex]
    await prisma.rediscoveryCard.create({
      data: {
        fragmentId: fragment.id,
        headline: cardData.headline,
        reason: cardData.reason,
        confidence: cardData.confidence,
        status: cardData.status,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      },
    })
  }

  console.log(`✅ Created ${rediscoveryCards.length} rediscovery cards`)

  // Create timeline events
  const timelineEvents = [
    { type: 'captured', title: 'Saved constellation idea', fragmentIndex: 2, daysAgo: 21 },
    { type: 'captured', title: 'Added coffee shop insight', fragmentIndex: 4, daysAgo: 18 },
    { type: 'resurfaced', title: 'Rediscovered color research', fragmentIndex: 11, daysAgo: 3 },
    { type: 'opened', title: 'Opened color research card', fragmentIndex: 11, daysAgo: 3 },
    { type: 'captured', title: 'Saved user interview notes', fragmentIndex: 8, daysAgo: 12 },
    { type: 'resurfaced', title: 'Interview insights resurfaced', fragmentIndex: 8, daysAgo: 1 },
    { type: 'saved_today', title: 'Saved interview insights for today', fragmentIndex: 8, daysAgo: 1 },
    { type: 'captured', title: 'Added morning routine ideas', fragmentIndex: 0, daysAgo: 25 },
    { type: 'resurfaced', title: 'Morning routine tips resurfaced', fragmentIndex: 0, daysAgo: 5 },
    { type: 'snoozed', title: 'Snoozed morning routine card', fragmentIndex: 0, daysAgo: 5 },
  ]

  for (const eventData of timelineEvents) {
    const fragment = eventData.fragmentIndex !== undefined ? fragments[eventData.fragmentIndex] : null
    await prisma.timelineEvent.create({
      data: {
        userId: user.id,
        fragmentId: fragment?.id,
        eventType: eventData.type,
        title: eventData.title,
        description: `${eventData.title} - ${fragment?.summary || 'System event'}`,
        eventDate: new Date(Date.now() - eventData.daysAgo * 24 * 60 * 60 * 1000),
      },
    })
  }

  console.log(`✅ Created ${timelineEvents.length} timeline events`)

  // Create research insights
  for (const insight of researchInsights) {
    await prisma.researchInsight.create({
      data: insight,
    })
  }

  console.log(`✅ Created ${researchInsights.length} research insights`)

  // Create iteration notes
  for (const iteration of iterationNotes) {
    await prisma.iterationNote.create({
      data: iteration,
    })
  }

  console.log(`✅ Created ${iterationNotes.length} iteration notes`)

  console.log('🎉 Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
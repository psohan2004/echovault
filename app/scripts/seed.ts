
import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'
import { generateAccessCode } from '../lib/utils'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed...')

  // Create test user
  const hashedPassword = await hash('johndoe123', 12)
  
  const testUser = await prisma.user.upsert({
    where: { email: 'john@doe.com' },
    update: {},
    create: {
      email: 'john@doe.com',
      name: 'John Doe',
      password: hashedPassword,
    },
  })

  console.log('✅ Test user created:', testUser.email)

  // Create sample capsules
  const capsules = [
    {
      title: 'Birthday Memories 2024',
      description: 'A collection of memories from my 25th birthday celebration',
      theme: 'BIRTHDAY' as any,
      unlockDate: new Date('2025-01-15'),
      isPublic: true,
      accessCode: generateAccessCode(),
      creatorId: testUser.id,
    },
    {
      title: 'Love Letter to Future Me',
      description: 'Personal reflections and hopes for the future',
      theme: 'PERSONAL_GROWTH' as any,
      unlockDate: new Date('2025-12-31'),
      isPublic: false,
      accessCode: generateAccessCode(),
      creatorId: testUser.id,
    },
    {
      title: 'Graduation Celebration',
      description: 'Memories from my college graduation ceremony',
      theme: 'ACHIEVEMENT' as any,
      unlockDate: new Date('2025-06-15'),
      isPublic: true,
      accessCode: generateAccessCode(),
      creatorId: testUser.id,
    },
    {
      title: 'Wedding Anniversary',
      description: 'Celebrating 5 years of marriage',
      theme: 'ANNIVERSARY' as any,
      unlockDate: new Date('2025-08-20'),
      isPublic: true,
      accessCode: generateAccessCode(),
      creatorId: testUser.id,
    }
  ]

  for (const capsuleData of capsules) {
    const capsule = await prisma.capsule.create({
      data: {
        ...capsuleData,
        media: {
          create: [
            {
              type: 'TEXT',
              url: '',
              title: 'Personal Note',
              description: `This is a heartfelt message for the ${capsuleData.theme.toLowerCase()} capsule. These memories will be precious when unlocked in the future.`,
              order: 0,
            },
            {
              type: 'IMAGE',
              url: 'https://i.ytimg.com/vi/Ss2kxqNYdF0/maxresdefault.jpg',
              title: 'Celebration Photo',
              description: 'A beautiful moment captured in time',
              order: 1,
            }
          ]
        }
      },
      include: {
        media: true
      }
    })

    console.log(`✅ Created capsule: ${capsule.title} (${capsule.accessCode})`)
  }

  console.log('🎉 Seed completed successfully!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })

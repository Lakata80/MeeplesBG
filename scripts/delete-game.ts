import { PrismaClient } from '@prisma/client'

const slug = process.argv[2]
if (!slug) {
  console.error('Usage: npx tsx scripts/delete-game.ts <slug>')
  process.exit(1)
}

const prisma = new PrismaClient()

async function main() {
  const game = await prisma.game.findUnique({
    where: { slug },
    select: { id: true, titleBg: true, titleEn: true },
  })
  if (!game) {
    console.log(`Не е намерена игра: ${slug}`)
    return
  }
  console.log(`Намерена: ${game.titleBg || game.titleEn} (id: ${game.id})`)
  await prisma.game.delete({ where: { slug } })
  console.log('Изтрита успешно.')
}

main().finally(() => prisma.$disconnect())

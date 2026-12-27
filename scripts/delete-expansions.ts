import { PrismaClient } from '@prisma/client'

const baseSlug = process.argv[2]
if (!baseSlug) {
  console.error('Usage: npx tsx scripts/delete-expansions.ts <base-game-slug>')
  process.exit(1)
}

const prisma = new PrismaClient()

async function main() {
  const base = await prisma.game.findUnique({
    where: { slug: baseSlug },
    select: { id: true, titleBg: true, titleEn: true },
  })
  if (!base) {
    console.log(`Не е намерена базова игра: ${baseSlug}`)
    return
  }

  const expansions = await prisma.game.findMany({
    where: { baseGameId: base.id },
    select: { id: true, slug: true, titleBg: true, titleEn: true },
  })
  if (!expansions.length) {
    console.log('Няма разширения за тази игра.')
    return
  }

  console.log(`Базова игра: ${base.titleBg || base.titleEn}`)
  console.log(`Разширения за изтриване (${expansions.length}):`)
  for (const e of expansions) console.log(`  - ${e.slug} (${e.titleBg || e.titleEn})`)

  const { count } = await prisma.game.deleteMany({ where: { baseGameId: base.id } })
  console.log(`\nИзтрити: ${count}`)
}

main().finally(() => prisma.$disconnect())

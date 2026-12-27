import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const expansions = await prisma.game.findMany({
    where: {
      baseGameId: { not: null },
      OR: [
        { descriptionBg: null },
        { descriptionBg: '' },
      ],
    },
    select: {
      slug: true,
      titleBg: true,
      titleEn: true,
      isActive: true,
      baseGame: { select: { titleBg: true, titleEn: true } },
    },
    orderBy: { titleEn: 'asc' },
    take: 100,
  })

  if (!expansions.length) {
    console.log('Няма непреведени разширения.')
    return
  }

  console.log(`Намерени ${expansions.length} непреведени разширения:\n`)
  for (const e of expansions) {
    const base = e.baseGame?.titleBg || e.baseGame?.titleEn || '?'
    const title = e.titleBg || e.titleEn || '(без заглавие)'
    const active = e.isActive ? '' : ' [неактивна]'
    console.log(`  ${e.slug}${active}`)
    console.log(`    ${title} (базова игра: ${base})`)
  }
}

main().finally(() => prisma.$disconnect())

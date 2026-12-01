'use client'

import { useEffect, useState } from 'react'
import { useSession }          from 'next-auth/react'
import { CollectionStatus }    from '@prisma/client'
import CollectionButtons       from '@/components/game/CollectionButtons'
import ImageUploadButton       from '@/components/game/ImageUploadButton'

interface Props {
  gameId: string
  slug:   string
}

export default function GameCollectionPanel({ gameId, slug }: Props) {
  const { status }                             = useSession()
  const [колекцияСтатус, setКолекцияСтатус]   = useState<CollectionStatus | null>(null)
  const [fetchedGameId, setFetchedGameId]      = useState<string | null>(null)

  useEffect(() => {
    if (status !== 'authenticated') return
    fetch(`/api/user/game-status?gameId=${gameId}`)
      .then((r) => r.json())
      .then((data) => {
        setКолекцияСтатус(data.collectionStatus ?? null)
        setFetchedGameId(gameId)
      })
      .catch(() => setFetchedGameId(gameId))
  }, [gameId, status])

  const влязъл  = status === 'authenticated'
  const зареден = status === 'unauthenticated' || fetchedGameId === gameId

  return (
    <>
      {/* Бутони за качване снимка — само за логнати */}
      {влязъл && <ImageUploadButton slug={slug} />}

      {/* Бутони за колекция */}
      <div className="flex flex-wrap gap-2 mb-3 mt-3">
        <CollectionButtons
          gameId={gameId}
          slug={slug}
          текущСтатус={зареден ? колекцияСтатус : null}
          влязъл={влязъл && зареден}
        />
      </div>
    </>
  )
}

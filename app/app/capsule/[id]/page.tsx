
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { CapsuleViewClient } from '@/components/capsule-view-client'

export default async function CapsulePage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  
  return <CapsuleViewClient capsuleId={params.id} session={session} />
}

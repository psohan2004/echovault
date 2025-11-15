
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { CreateCapsuleClient } from '@/components/create-capsule-client'

export default async function CreateCapsulePage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect('/auth/login')
  }

  return <CreateCapsuleClient />
}

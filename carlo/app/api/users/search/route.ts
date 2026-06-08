import { NextResponse } from 'next/server'
import { createClerkClient } from '@clerk/backend'

const clerkClient = createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY })

export async function GET(
    req: Request
){
    const { searchParams } = new URL(req.url)
    const query = searchParams.get('q')

    if (!query || query.length < 2) {
        return NextResponse.json([])
    }

    const { data } = await clerkClient.users.getUserList({
        query,
    })

    return NextResponse.json(
    data.map(user => ({
      id: user.id,
      email: user.emailAddresses[0]?.emailAddress,
      name: `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim(),
    }))
  )
}
import { NextResponse } from 'next/server'
import { createClerkClient } from '@clerk/backend'
import { auth} from '@clerk/nextjs/server'

const clerkClient = createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY })

export async function POST(
    req: Request
){
    const { userId } = await auth()

    if (!userId) {
        return NextResponse.json(
            { error: 'Unauthorized' },
            { status: 401 }
        )
    }

    const body = await req.json();
    const { userIds } = body

    if(!Array.isArray(userIds)){
        return NextResponse.json({error:'user ids must be an array'}, {status: 400})
    }

    try {
        const users = await Promise.all(
            userIds.map((id: string) => clerkClient.users.getUser(id))
        )
        return NextResponse.json({users})
    } catch (error) {
        return NextResponse.json(
            { error: 'Some users not found' },
            { status: 404 }
        )
    }


}
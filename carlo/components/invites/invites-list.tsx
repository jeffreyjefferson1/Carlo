'use client'
import { useOrgs } from '@/hooks/use-organization'
import { Check } from 'lucide-react'
import React from 'react'
import { Button } from '../ui/button'

const InvitesList = () => {
    const {invites, acceptInvite} = useOrgs()

    const handleAcceptInvite = async (id:string) => {
        try {
            await acceptInvite(id)
        } catch (error) {
            throw new Error(`Failed to accept invite: ${error}`)
        }
    }
    
    return (
        <div className='border rounded-lg'>
            <div className='grid grid-cols-6 border-b last:border-b-0 p-6 py-4'>
                <div className='col-span-3'>
                    Organization
                </div>
                <div>
                    Role
                </div>
                <div>
                    Status
                </div>
                <div className='text-right'>
                    Action
                </div>
            </div>
            {invites.map((invite) => (
                <div className='grid grid-cols-6 border-b last:border-b-0 px-6 py-4 bg-secondary/50 hover:bg-secondary' key={invite.id}>
                    <div className='col-span-3'>
                        {invite.organization.name}
                    </div>
                    <div>
                        {invite.role}
                    </div>
                    <div>
                        {invite.status}
                    </div>
                    <div className='text-right'>
                        <Button variant={'ghost'} onClick={() => handleAcceptInvite(invite.id)}>
                            <Check className='text-green-500'/>
                        </Button>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default InvitesList

import InvitesHeader from '@/components/invites/invites-header'
import InvitesList from '@/components/invites/invites-list'
import React from 'react'

const InvitesPage = () => {
    return (
        <div className='w-full min-h-full flex flex-col items-stretch px-6 mx-auto space-y-4'>
            <InvitesHeader />
            <InvitesList />
        </div>
    )
}

export default InvitesPage

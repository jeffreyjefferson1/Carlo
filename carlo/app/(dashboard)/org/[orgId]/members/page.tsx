import MembersContent from '@/components/members/members-content'
import React from 'react'

const MembersPage = async ({
    params
}: {
    params:Promise<{ orgId: string }>;
}) => {
    const {orgId} = await params;
    return (
        <MembersContent 
            orgId={orgId}
        />
    )
}

export default MembersPage

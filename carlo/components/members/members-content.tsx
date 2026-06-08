'use client'
import { useOrg } from '@/hooks/use-organization';
import MembersHeader from './members-headers';
import MembersList from './members-list';

const MembersContent = ({
    orgId
} : {
    orgId:string
}) => {
    const {members, addMember, organization} = useOrg(orgId);
    return (
        <div className='w-full max-w-7xl min-h-full flex flex-col items-stretch mx-auto'>
            <MembersHeader
                members={members}
                invite={addMember}
            />
            <MembersList 
                organization={organization}
                members={members}
            />
        </div>
    )
}

export default MembersContent

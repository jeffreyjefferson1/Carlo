import React from 'react'
import { Member, Organization } from '@/lib/supabase/models'

const MembersList = ({
    organization,
    members
} : {
    organization: Organization | null;
    members: Member[]
}) => {
    return (
        <div className='px-4 lg:px-10'>
            <div className='border rounded-lg'>
                <div className='grid grid-cols-6 border-b p-6 py-4'>
                    <div className='col-span-3'>
                        Users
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
                <div className='grid grid-cols-6 border-b last:border-b-0 px-6 py-4 bg-secondary/50 hover:bg-secondary'>
                        <div className='col-span-3'>
                            {organization?.user_id}
                        </div>
                        <div>
                            owner
                        </div>
                        <div>
                            active
                        </div>
                        <div className='text-right'>
                            
                        </div>
                    </div>
                {members.map((member) => (
                    <div className='grid grid-cols-6 border-b last:border-b-0 px-6 py-4 bg-secondary/50 hover:bg-secondary' key={member.id}>
                        <div className='col-span-3'>
                            {member.user_id}
                        </div>
                        <div>
                            {member.role}
                        </div>
                        <div>
                            {member.status}
                        </div>
                        <div className='text-right'>
                            
                        </div>
                    </div>
                ))}
                
            </div>
        </div>
        
    )
}

export default MembersList

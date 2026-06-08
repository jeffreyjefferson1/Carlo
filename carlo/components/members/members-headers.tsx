import { Search } from 'lucide-react'
import React from 'react'
import { Input } from '../ui/input'
import { Separator } from '../ui/separator'
import AddMemberForm from './add-member-form'
import { Member } from '@/lib/supabase/models'

const MembersHeader = ({
    invite,
    members
}: {
    invite: (memberData: {
        user_id: string;
        role: "member" | "admin";
        status: "invited" | "active";
    }) => Promise<void>;
    members: Member[];
}) => {
    return (
        <div className='w-full flex items-center justify-between p-4 lg:p-10'>
            <div className='flex flex-col gap-2 justify-center'>
                <h1 className='text-4xl'>
                    Members
                </h1>
                <div className='relative'>
                    <Search className='absolute left-2.5 top-1/2 transform -translate-y-1/2 h-4 w-4 text-secondary-foreground'/>
                    <Input 
                        className='pl-8 md:w-60 h-8'
                        placeholder='Filter members'
                    />
                </div>
            </div>
            <div className='flex items-center gap-x-6'>
                <div className='flex flex-col gap-y-1'>
                    <span className='text-sm text-muted-foreground'>
                        Members
                    </span>
                    <span className='text-2xl'>
                        {members.length+1}
                    </span>
                </div>
                <Separator 
                    orientation="vertical"
                    className="data-[orientation=vertical]:h-5"
                />
                <AddMemberForm 
                    invite={invite}
                />
            </div>
        </div>
    )
}

export default MembersHeader

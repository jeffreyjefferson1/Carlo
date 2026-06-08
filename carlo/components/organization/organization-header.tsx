import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PlusIcon, Search, } from 'lucide-react'
import { useRouter } from 'next/navigation'

const OrganizationHeader = () => {
    const router = useRouter();
    return (
        <>
            <div className='w-full pt-12 mx-auto'>
                <h1 className='text-4xl'>
                    Your Organizations
                </h1>
            </div>
            <div className='w-full mx-auto flex justify-between gap-2'>
                <div className='relative'>
                    <Search className='absolute left-2.5 top-1/2 transform -translate-y-1/2 h-4 w-4 text-secondary-foreground'/>
                    <Input 
                        className='pl-8 md:w-60 h-8'
                        placeholder='Search for an Organization'
                    />
                </div>
                <Button size={'sm'} onClick={() => router.push('/create')}>
                    <PlusIcon />
                    New Organization
                </Button>
            </div>
        </>
    )
}

export default OrganizationHeader

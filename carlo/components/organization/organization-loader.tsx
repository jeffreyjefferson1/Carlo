import React from 'react'
import { Skeleton } from '../ui/skeleton'

const OrganizationLoader = () => {
    return (
        <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4'>
            <Skeleton className='w-full h-[74px]'/>
            <Skeleton className='w-full h-[74px]'/>
            <Skeleton className='w-full h-[74px]'/>
            <Skeleton className='w-full h-[74px]'/>
        </div>
        
    )
}

export default OrganizationLoader

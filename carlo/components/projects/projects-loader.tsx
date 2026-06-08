import React from 'react'
import { Skeleton } from '../ui/skeleton'

const ProjectLoader = () => {
    return (
        <div className='relative flex w-full min-w-0 flex-col p-2 px-0'>
            <div className='flex flex-col items-start gap-2 border-b p-4'>
                <div className='flex w-full items-center gap-2'>
                    <Skeleton className='w-full h-5'/>
                </div>
                <Skeleton className='w-1/3 h-5'/>
                <Skeleton className='w-2/3 h-5'/>
            </div>
        </div>
    )
}

export default ProjectLoader

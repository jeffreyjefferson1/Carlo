import React from 'react'
import { Skeleton } from '../ui/skeleton'

const BoardsListLoader = () => {
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 px-4 lg:px-10'>
            <Skeleton className='w-full h-24'/>
            <Skeleton className='w-full h-24'/>
            <Skeleton className='w-full h-24'/>
            <Skeleton className='w-full h-24'/>
        </div>
    )
}

export default BoardsListLoader

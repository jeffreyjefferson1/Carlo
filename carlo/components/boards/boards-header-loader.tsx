import React from 'react'
import { Skeleton } from '../ui/skeleton'
import { Separator } from '../ui/separator'

const BoardsHeaderLoader = () => {
    return (
        <div className='w-full flex items-center justify-between p-4 lg:p-10'>
            <div className='w-full flex flex-col gap-2 justify-center'>
                <Skeleton className='w-full h-10'/>
                <Skeleton className='w-full h-8'/>
            </div>
        </div>
    )
}

export default BoardsHeaderLoader

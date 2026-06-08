import React from 'react'
import { Button } from '../ui/button'
import { ArrowLeft } from 'lucide-react'
import { Skeleton } from '../ui/skeleton'
import { Separator } from '../ui/separator'

const ColumnsLoader = () => {
    return (
        <div className='w-full flex flex-col h-full'>
            <div className='border-b dark:border-border/30 h-[111px] w-full flex items-center justify-between px-4 lg:px-6'>
                <div className='flex items-center gap-2'>
                    <Button variant={'ghost'}>
                        <ArrowLeft />
                    </Button>
                    <Skeleton 
                        className='w-2xs h-10'
                    />
                </div>
                <div className='flex items-center gap-x-6'>
                    <div className='flex flex-col gap-y-1'>
                        <span className='text-sm text-muted-foreground'>
                            Columns
                        </span>
                        <Skeleton 
                            className='w-10 h-10'
                        />
                    </div>
                    <div className='flex flex-col gap-y-1'>
                        <span className='text-sm text-muted-foreground'>
                            Tasks
                        </span>
                        <Skeleton 
                            className='w-10 h-10'
                        />
                    </div>
                    <Separator 
                        orientation="vertical"
                        className="data-[orientation=vertical]:h-5"
                    />
                    <Skeleton 
                        className='w-30 h-9'
                    />
                </div>
            </div>
            
            <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 p-4 lg:p-6 h-full'>
                <Skeleton 
                    className='w-full h-[210px]'
                />
                <Skeleton 
                    className='w-full h-[210px]'
                />
                <Skeleton 
                    className='w-full h-[210px]'
                />
                <Skeleton 
                    className='w-full h-[210px]'
                />
            </div>
        </div>
    )
}

export default ColumnsLoader

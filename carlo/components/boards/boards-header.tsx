'use client'
import React from 'react'
import { Search } from 'lucide-react';
import { Input } from '../ui/input';
import { useOrg } from '@/hooks/use-organization';
import CreateBoardForm from './create-board-form';
import { Separator } from '../ui/separator';
import { Skeleton } from '../ui/skeleton';
import BoardsHeaderLoader from './boards-header-loader';
import { BoardWithUser, Organization } from '@/lib/supabase/models';

const BoardsHeader = ({
    organization,
    boards,
    createBoard,
    loading,
    error
} : {
    organization: Organization | null
    boards: BoardWithUser[]
    createBoard: (boardData: {
        title: string;
        description?: string | undefined;
        color?: string | undefined;
    }) => Promise<void>
    loading: boolean
    error: string | null
}) => {

    if(loading){
        return (
            <BoardsHeaderLoader />
        )
    }

    if(!organization){
        return (
            <BoardsHeaderLoader />
        )
    }

    return (
        <div className='w-full flex items-center justify-between p-4 lg:p-10'>
            <div className='flex flex-col gap-2 justify-center'>
                <h1 className='text-4xl'>
                    {organization.name ? `${organization.name} Boards` : ''}
                </h1>
                <div className='relative'>
                    <Search className='absolute left-2.5 top-1/2 transform -translate-y-1/2 h-4 w-4 text-secondary-foreground'/>
                    <Input 
                        className='pl-8 md:w-60 h-8'
                        placeholder='Search for a board'
                    />
                </div>
            </div>
            <div className='flex items-center gap-x-6'>
                <div className='flex flex-col gap-y-1'>
                    <span className='text-sm text-muted-foreground'>
                        Boards
                    </span>
                    <span className='text-2xl'>
                        {boards.length}
                    </span>
                </div>
                <Separator 
                    orientation="vertical"
                    className="data-[orientation=vertical]:h-5"
                />
                <CreateBoardForm 
                    createBoard={createBoard}
                />
            </div>
        </div>
    )
}

export default BoardsHeader

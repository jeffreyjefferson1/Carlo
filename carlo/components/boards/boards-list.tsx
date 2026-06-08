'use client'
import { useOrg } from '@/hooks/use-organization';
import { cn, formatName } from '@/lib/utils';
import Link from 'next/link';
import React from 'react'
import { Card, CardContent, CardDescription, CardTitle } from '../ui/card';
import BoardsListLoader from './boards-list-loader';
import { BoardWithUser } from '@/lib/supabase/models';

const BoardsList = ({
    orgId,
    boards,
    loading,
    error
}:{
    orgId: string
    boards:BoardWithUser[]
    loading:boolean
    error:string | null
}) => {

    if(loading || error) {
        return (
            <BoardsListLoader />
        )
    }
    //TO DO: error should not be here only doing this to fix minor bug as of the moment

    if(boards.length === 0){
        return(
            <div className='flex flex-1 justify-center items-center h-full'>
                No Boards Yet
            </div>
        )
    }

    return (
        <div className={cn(
            'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 px-4 lg:px-10',
        )}>
            {boards.map((board) => (
                <Link
                    href={`/org/${orgId}/boards/${board.id}`}
                    key={board.id}
                    className='*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:shadow-xs'
                >
                    <Card className="@container/card rounded-md py-4 hover:border-primary h-24 justify-center">
                        <CardContent className='flex items-center gap-2 px-4'>
                            <div className='rounded-full bg-primary dark:bg-accent text-primary-foreground min-w-10 min-h-10 flex justify-center items-center'>
                                {board.title[0].toLocaleUpperCase()}
                            </div>
                            <div>
                                <CardTitle className="text-sm font-semibold tabular-nums">
                                    {board.title}
                                </CardTitle>
                                <span className="line-clamp-1 text-xs whitespace-break-spaces">
                                    {board.description}
                                </span>
                                <CardDescription className='text-xs font-medium space-x-1 flex items-center'>
                                    <span>
                                        {board.user
                                            ? formatName(board.user.firstName ?? '', board.user.lastName ?? '')
                                            : 'Unknown user'
                                        }
                                    </span>
                                    <span>○</span>
                                    <span>
                                        {
                                            new Date(board.created_at).toLocaleDateString("en-US", {
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric",
                                            })
                                        }
                                    </span>
                                </CardDescription>
                            </div>
                        </CardContent>
                    </Card>
                </Link>
            ))}
        </div>
    )
}

export default BoardsList

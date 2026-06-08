'use client'
import React from 'react'
import { Button } from '../ui/button'
import { Filter } from 'lucide-react'
import { Input } from '../ui/input'
import { ScrollArea } from '../ui/scroll-area'
import { useOrg } from '@/hooks/use-organization'
import { formatName } from '@/lib/utils'
import CreateProjectForm from './create-project-form'
import Link from 'next/link'
import ProjectLoader from './projects-loader'

const ProjectList = ({
    orgId
} : {
    orgId:string
}) => {
    const {boards, loading, error , createBoard} = useOrg(orgId);
    
    return (
        <div 
            className='hidden md:flex flex-col border-r  rounded-bl-xl min-w-2xs max-w-2xs text-sidebar-foreground dark:border-border/30 h-full bg-background'
        >
            <div className='flex flex-col shrink-0 gap-3.5 border-b p-4 dark:border-border/30'>
                <CreateProjectForm createBoard={createBoard}/>
                <div className='flex gap-2 justify-between'>
                    <Input
                        className='bg-background h-8 w-full shadow-none'
                        placeholder='Search Projects'
                    />
                    <Button variant={'outline'} size={'icon-sm'}>
                        <Filter />
                    </Button>
                    
                </div>
            </div>
            {error ? (
                <div className='h-full w-full flex justify-center items-center'>
                    <span className="font-semibold">Error fetching boards</span>
                </div>
            ) : (
                <>
                    {loading ? (
                        <ScrollArea className='min-h-0 gap-2'>
                            {[...Array(4)].map((_, idx) => (
                                <ProjectLoader key={idx}/>
                            ))}
                        </ScrollArea>
                    ) : boards.length === 0 ? (
                        <div className='h-full w-full flex justify-center items-center'>
                            <span className="font-semibold">No Boards Yet</span>
                        </div>
                    ) : (
                        <ScrollArea className='min-h-0 gap-2'>
                            {boards.map((board) => (
                                <Link 
                                    href={`/org/${orgId}/boards/${board.id}`}
                                    key={board.id} 
                                    className='relative flex w-full min-w-0 flex-col p-2 px-0'
                                >
                                    <div
                                        className="cursor-pointer hover:bg-sidebar-accent hover:text-sidebar-accent-foreground flex flex-col items-start gap-2 border-b p-4 text-sm leading-tight whitespace-nowrap dark:border-border/30"
                                    >
                                        <div className="flex w-full items-center gap-2">
                                            <span>{formatName(board.user?.firstName!, board.user?.lastName!)}</span>{" "}
                                            <span className="ml-auto text-xs">
                                                {
                                                    new Date(board.created_at).toLocaleDateString("en-US", {
                                                        year: "numeric",
                                                        month: "long",
                                                        day: "numeric",
                                                    })
                                                }
                                            </span>
                                        </div>
                                        <span className="font-semibold">{board.title}</span>
                                        <span className="line-clamp-2 w-[260px] text-xs whitespace-break-spaces">
                                            {board.description}
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </ScrollArea>
                    )}
                </>
            )}
        </div>
    )
}

export default ProjectList
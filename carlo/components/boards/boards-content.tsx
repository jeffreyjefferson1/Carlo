'use client'
import React from 'react'
import { useOrg } from '@/hooks/use-organization';
import BoardsHeader from './boards-header'
import BoardsList from './boards-list'

const BoardsContent = ({
    orgId
} : {
    orgId:string
}) => {
    const {organization, boards, loading, error, createBoard} = useOrg(orgId);

    return (
        <div className='w-full min-h-full max-w-7xl flex flex-col items-stretch mx-auto'>
            <BoardsHeader 
                organization={organization}
                boards={boards}
                loading={loading}
                error={error}
                createBoard={createBoard}
            />
            <BoardsList 
                orgId={orgId}
                boards={boards} 
                loading={loading} 
                error={error} 
            />
        </div>
    )
}

export default BoardsContent

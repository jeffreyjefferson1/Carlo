import ColumnsGrid from '@/components/columns/columns-grid';
import React from 'react'

const BoardPage = async ({
    params
}: {
    params: Promise<{ boardId: string }>;
}) => {
    const {boardId} = await params;

    return (
        <div className='w-full h-full'>
            <ColumnsGrid boardId={boardId} />
        </div>
    )
}

export default BoardPage

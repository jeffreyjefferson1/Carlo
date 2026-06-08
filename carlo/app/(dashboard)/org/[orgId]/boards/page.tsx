import BoardsContent from '@/components/boards/boards-content';
import BoardsHeader from '@/components/boards/boards-header'
import BoardsList from '@/components/boards/boards-list';
import React from 'react'

const BoardPage = async ({
    params
} : {
    params:Promise<{ orgId: string }>;
}) => {
    const { orgId } = await params;
    return (
        <BoardsContent 
            orgId={orgId}
        />
    )
}

export default BoardPage


// 'use client'

// import { useOrg } from '@/hooks/use-organization';
// import { redirect, useParams } from 'next/navigation';
// import React from 'react'

// const BoardsPage = () => {
//     const { orgId } = useParams<{orgId:string}>();
//     const {boards, loading} = useOrg(orgId);

//     if (loading) {
//         return (
//             <div className="w-full flex h-full items-center justify-center text-muted-foreground">
//                 Loading Boards
//             </div>
//         );
//     }

//     if (!loading && boards.length === 0){
//         return (
//             <div className="w-full flex h-full items-center justify-center text-muted-foreground">
//                 Create a board first to see its contents
//             </div>
//         )
//     }

//     redirect(`/org/${orgId}/boards/${boards[0].id}`)
// }

// export default BoardsPage

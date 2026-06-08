import ProjectList from '@/components/projects/project-list'
import React from 'react'

const layout = ({
    children
}: {
    children:React.ReactNode
}) => {
    return (
        <div className='w-full flex h-[calc(100vh-64px)] dark:h-[calc(100vh-66px)]'>
            {children}
        </div>
    )
}

export default layout

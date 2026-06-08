import { TaskWithUser } from '@/lib/supabase/models'
import React from 'react'
import { Badge } from '../ui/badge'
import { cn, formatName } from '@/lib/utils'
import { Button } from '../ui/button'
import { Ellipsis } from 'lucide-react'

const TaskOverlay = ({
    task
} : {
    task: TaskWithUser
}) => {
    return (
        <div className='border rounded-md p-2 flex flex-col gap-1.5 min-w-0' >
            <div className='flex justify-between items-center'>
                <h2 className='font-semibold text-sm flex items-center gap-1'>
                    {task.title}
                    <Badge 
                        className={cn(
                            'rounded-md text-foreground p-1 h-4 text-[10px]',
                            `${task.priority === 'high' ? 'bg-red-200 text-red-500' : `${task.priority === 'medium' ? 'bg-orange-200 text-orange-500' : 'bg-blue-200 text-blue-500'}`}`
                        )}
                    >
                        {task.priority}
                    </Badge>
                </h2>
                <div className='flex items-center gap-0.5'>
                    {/* <MoveTaskForm columns={columns} idx={idx} taskId={task.id} move={moveTask}/> */}
                    <Button variant={'ghost'} size={'icon-sm'}>
                        <Ellipsis />
                    </Button>
                </div>
                
            </div>
            <span className='text-xs text-muted-foreground'>
                {task.description}
            </span>
            <div className='min-w-0 flex flex-col gap-1'>
                <span className='block text-xs text-muted-foreground truncate text-ellipsis'>
                    {task.user
                        ? formatName(task.user.firstName ?? '', task.user.lastName ?? '')
                        : 'Unknown user'
                    } ● {
                        new Date(task.created_at).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                        })
                    }
                </span>
                <span className='block text-xs text-muted-foreground truncate text-ellipsis'>
                    Assigned to {task.assignee_id} ● Due {
                        new Date(task.due_date!).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                        })
                    }
                </span>
            </div>
        </div>
    )
}

export default TaskOverlay

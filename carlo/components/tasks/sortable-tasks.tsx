import React from 'react'
import { Badge } from '../ui/badge'
import EditTaskForm from './edit-task-form'
import { cn, formatName } from '@/lib/utils'
import { Task, TaskWithUser } from '@/lib/supabase/models'
import { useSortable } from '@dnd-kit/sortable'
import {CSS} from '@dnd-kit/utilities'

const SortableTask = ({
    task,
    updateTask
} : {
    task: TaskWithUser;
    updateTask: (taskId: string, updates: Partial<Task>) => Promise<Task | undefined>;
}) => {
    const {
        attributes, 
        listeners, 
        setNodeRef, 
        transform, 
        transition, 
        isDragging
    } = useSortable({id: task.id})
    const styles = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    }
    return (
        <div ref={setNodeRef} style={styles} {...listeners} {...attributes}>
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
                        <EditTaskForm task = {task} update={updateTask}/>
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
        </div>
    )
}

export default SortableTask

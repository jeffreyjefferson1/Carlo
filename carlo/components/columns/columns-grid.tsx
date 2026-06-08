'use client'
import { useBoard } from '@/hooks/use-board'
import React, { useState } from 'react'
import { Separator } from '../ui/separator'
import { Button } from '../ui/button'
import EditProjectForm from './edit-project-form'
import { Card, CardContent} from '../ui/card'
import { ArrowLeft } from 'lucide-react'
import { Badge } from '../ui/badge'
import CreateTaskForm from '../tasks/create-task-form'
import { cn, formatName } from '@/lib/utils'
import MoveTaskForm from '../tasks/move-task-form'
import CreateColumnForm from './create-column-form'
import EditColumnForm from './edit-column-form'
import EditTaskForm from '../tasks/edit-task-form'
import { useRouter } from 'next/navigation'

import DroppableColumns from './droppable-columns'
import { DndContext, DragEndEvent, DragOverEvent, DragOverlay, DragStartEvent, PointerSensor, rectIntersection, useSensor, useSensors } from '@dnd-kit/core'
import { ColumnWithTasks, TaskWithUser } from '@/lib/supabase/models'
import TaskOverlay from '../tasks/task-overlay'
import ColumnsLoader from './columns-loader'

const ColumnsGrid = ({
    boardId
} : {
    boardId: string
}) => {
    const { 
        board, 
        columns,
        setColumns,
        updateBoard,
        createColumn, 
        updateColumn, 
        createTask, 
        moveTask, 
        updateTask, 
        loading, 
        error
    } = useBoard(boardId);

    const router = useRouter()
    
    const [activeTask, setActiveTask] = useState<TaskWithUser | null>(null)
    
    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 12
            }
        })
    );

    function handleDragStart(event: DragStartEvent) {
        const taskId =  event.active.id as string;
        const task = columns.flatMap((col) => col.tasks).find((task) => task.id === taskId)

        if(task){
            setActiveTask(task)
        }
    }

    function handleDragOver(event: DragOverEvent) {
        const {active, over} = event;
        if(!over) return;

        const activeId = active.id as string;
        const overId = over.id as string;

        const sourceColumn = columns.find((col) => col.tasks.some((task) => task.id === activeId));
        const targetColumn = columns.find((col) => col.tasks.some((task) => task.id === overId));

        if(!sourceColumn || !targetColumn) return;

        if(sourceColumn.id === targetColumn.id){
            const activeIndex = sourceColumn.tasks.findIndex((task) => task.id === activeId);
            const overIndex = targetColumn.tasks.findIndex((task) => task.id === overId);

            if(activeIndex !== overIndex){
                setColumns((prev: ColumnWithTasks[]) => {
                    const newColumns = [...prev]

                    const column = newColumns.find((col) => col.id === sourceColumn.id)

                    if(column){
                        const tasks = [...column.tasks]

                        const [removed] = tasks.splice(activeIndex, 1);
                        tasks.splice(overIndex, 0, removed)
                        column.tasks = tasks
                    }

                    return newColumns;
                });
            };
        }

        
    }

    async function handleDragEnd(event: DragEndEvent) {
        const {active, over} = event;
        if(!over) return;

        const taskId = active.id as string;
        const overId = over.id as string;

        const targetColumn = columns.find((col) => col.id === overId);

        if(targetColumn) {
            const sourceColumn = columns.find((col) => col.tasks.some((task) => task.id === taskId));

            if(sourceColumn && sourceColumn.id !== targetColumn.id) {
                await moveTask(taskId, targetColumn.id, targetColumn.tasks.length);
            }
        } else {
            const sourceColumn = columns.find((col) => col.tasks.some((task) => task.id === taskId));
            const targetColumn = columns.find((col) => col.tasks.some((task) => task.id === overId));

            if(sourceColumn && targetColumn){
                const oldIndex = sourceColumn.tasks.findIndex((task) => task.id === taskId);
                const newIndex = targetColumn.tasks.findIndex((task) => task.id === overId);

                if(oldIndex !== newIndex){
                    await moveTask(taskId, targetColumn.id, newIndex)
                }
            }
        }
    }

    if(loading || error){
        return <ColumnsLoader />
    }
    
    return (
        <div className='w-full flex flex-col h-full'>
            <div className='border-b dark:border-border/30 h-[111px] w-full flex items-center justify-between px-4 lg:px-6'>
                <div className='flex items-center gap-2'>
                    <Button variant={'ghost'} onClick={() => router.back()}>
                        <ArrowLeft />
                    </Button>
                    <h1 className='text-3xl font-semibold'>
                        {board?.title}
                    </h1>
                    <EditProjectForm 
                        title={board?.title ?? ''}
                        description = {board?.description ?? ''}
                        update={updateBoard}
                        id={boardId}
                    />
                </div>
                <div className='flex items-center gap-x-6'>
                    <div className='flex flex-col gap-y-1'>
                        <span className='text-sm text-muted-foreground'>
                            Columns
                        </span>
                        <span className='text-2xl'>
                            {columns.length}
                        </span>
                    </div>
                    <div className='flex flex-col gap-y-1'>
                        <span className='text-sm text-muted-foreground'>
                            Tasks
                        </span>
                        <span className='text-2xl'>
                            {columns.reduce((sum, col) => sum + col.tasks.length, 0)}
                        </span>
                    </div>
                    <Separator 
                        orientation="vertical"
                        className="data-[orientation=vertical]:h-5"
                    />
                    <CreateColumnForm 
                        createColumn={createColumn}
                    />
                </div>
            </div>
            
            <DndContext
                sensors={sensors}
                collisionDetection={rectIntersection}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDragEnd={handleDragEnd}
            >
                <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 p-4 lg:p-6 h-full'>
                    {columns.map((col, idx) => (
                        <DroppableColumns
                            key={col.id}
                            column={col}
                            idx={idx}
                            updateColumn={updateColumn}
                            createTask={createTask}
                            updateTask={updateTask}
                        />
                    ))}

                    <DragOverlay>
                        {activeTask ? <TaskOverlay task = {activeTask}/> : null}
                    </DragOverlay>
                </div>
            </DndContext>
        </div>
    )
}

export default ColumnsGrid

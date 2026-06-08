import { Column, ColumnWithTasks, Task } from '@/lib/supabase/models'
import { Card, CardContent} from '../ui/card'
import { Badge } from '../ui/badge'
import CreateTaskForm from '../tasks/create-task-form'
import EditColumnForm from './edit-column-form'
import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import SortableTask from '../tasks/sortable-tasks'
import { ClipboardList } from 'lucide-react'

const DroppableColumns = ({
    column,
    updateColumn,
    createTask,
    updateTask
}: {
    column: ColumnWithTasks;
    idx: number;
    updateColumn:(columnId: string, title: string) => Promise<Column | undefined>;
    createTask: (
        columnId: string,
        taskData: {
            title: string,
            description?: string,
            assigneeId?: string,
            dueDate?: string,
            priority?: 'low' | 'medium' | 'high'
        }
    ) => Promise<Task | undefined>;
    updateTask: (taskId: string, updates: Partial<Task>) => Promise<Task | undefined>;
}) => {
    const { setNodeRef, isOver } = useDroppable({id: column.id})
    return (
        <div ref={setNodeRef} className={`h-full rounded-xl ${isOver ? 'bg-primary/15' : ''}`}>
            <Card className={`p-0 gap-0 h-fit ${isOver ? 'border-primary' : ''}`}>
                <div className='border-b px-6 py-4 flex justify-between items-center'>
                    <h1 className='leading-none font-semibold flex items-center gap-1'>
                        {column.title}
                        <Badge className='rounded-md bg-accent text-foreground'>
                            {column.tasks.length}
                        </Badge>
                    </h1>
                    <EditColumnForm
                        id={column.id}
                        title={column.title}
                        update={updateColumn}
                    />
                </div>
                <CardContent className='px-6 py-6 w-full h-full flex flex-col justify-between'>
                    <SortableContext 
                        items={column.tasks.map((task) => task.id)}
                        strategy={verticalListSortingStrategy}
                    >
                        {column.tasks.length > 0 ? (
                            <div className='space-y-3 pb-3'>
                                {column.tasks.map((task) => (
                                    <SortableTask
                                        key={task.id}
                                        task={task}
                                        updateTask={updateTask}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className='space-y-3 pb-3'>
                                <div className='border rounded-md flex flex-col items-center justify-center p-2  gap-1.5 min-w-0' >
                                    <div className='bg-secondary dark:bg-background rounded-full w-24 h-24 p-3 flex flex-col items-center justify-center gap-2'>
                                        <ClipboardList size={24}/>
                                        <span className='text-xs text-center'>
                                            No Tasks
                                        </span>
                                    </div>
                                    
                                </div>
                            </div>
                        )}
                        <CreateTaskForm 
                            id={column.id}
                            createTask={createTask}
                        />
                    </SortableContext>
                    
                </CardContent>
            </Card>
        </div>
    )
}

export default DroppableColumns

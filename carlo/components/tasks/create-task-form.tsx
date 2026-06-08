'use client'
import React, { useState } from 'react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Button } from '../ui/button'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '../ui/select'
import { Task } from '@/lib/supabase/models'

const CreateTaskForm = ({
    id,
    createTask
} : {
    id:string,
    createTask: (
        columnId: string,
        taskData: {
            title: string,
            description?: string,
            assigneeId?: string,
            dueDate?: string,
            priority?: 'low' | 'medium' | 'high'
        }
    ) => Promise<Task | undefined>
}) => {
    async function getTaskData(taskData: {
        title: string,
        description?: string,
        assigneeId?: string,
        dueDate?: string,
        priority: 'low' | 'medium' | 'high'
    }){
        await createTask(id, taskData);
    };

    const [loading, setLoading] = useState<boolean>(false)
    const [isOpen, setIsOpen] = useState<boolean>(false)

    const handleCreateTask = async (e: any) => {
        e.preventDefault();
        setLoading(true)
        try {
            const formData = new FormData(e.currentTarget);
            const taskData = {
                title: formData.get('title') as string,
                description: (formData.get('description') as string) || undefined,
                assigneeId: (formData.get('assignee') as string) || undefined,
                dueDate: (formData.get('date') as string) || undefined,
                priority: (formData.get('priority') as | 'low' | 'medium' | 'high') || 'medium',
            }

            if(taskData.title.trim()) {
                await getTaskData(taskData);
                setIsOpen(false)
            }
        } catch (error) {
            throw new Error(`Failed to create task: ${error}`)
        } finally {
            setLoading(false)
        }
        
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant={'dotted'} className='w-full'>
                    Add a task
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Create a task</DialogTitle>
                    <DialogDescription>
                        Fill in the details below to create a task. Click create task when you&apos;re
                        done.
                    </DialogDescription>
                </DialogHeader>
                <form className='grid gap-4' onSubmit={handleCreateTask}>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="title">Title</Label>
                            <Input 
                                id="title" 
                                name="title"
                                type='text'
                                required
                                placeholder='Enter Task Title'
                            />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="description">
                                Description 
                                <span className='text-foreground/50'>
                                    (Optional)
                                </span>
                            </Label>
                            <Textarea 
                                id="description" 
                                name="description"
                                placeholder='Enter Task Description'
                            />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="assignee">
                                Assignee
                            </Label>
                            <Select name='assignee'>
                                <SelectTrigger className='w-full cursor-pointer'>
                                    <SelectValue placeholder='Choose Assignee'/>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>Members</SelectLabel>
                                        <SelectItem value="1">Member 1</SelectItem>
                                        <SelectItem value="2">Member 2</SelectItem>
                                        <SelectItem value="3">Member 3</SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className='grid grid-cols-5 gap-2'>
                            <div className="grid gap-3 col-span-2">
                                <Label htmlFor="priority">
                                    Priority
                                </Label>
                                <Select name='priority' defaultValue='medium' required>
                                    <SelectTrigger className='w-full cursor-pointer'>
                                        <SelectValue placeholder='Choose Priority'/>
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            <SelectLabel>Priority</SelectLabel>
                                            <SelectItem value="low">Low</SelectItem>
                                            <SelectItem value="medium">Medium</SelectItem>
                                            <SelectItem value="high">High</SelectItem>
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid gap-3 col-span-3">
                                <Label htmlFor="date">
                                    Due Date
                                </Label>
                                <Input 
                                    id="date" 
                                    name="date"
                                    type='date'
                                    required
                                />
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button type='button' variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Creating...' : 'Create Task'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default CreateTaskForm

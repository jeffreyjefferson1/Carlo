'use client'
import React, { useState } from 'react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Button } from '../ui/button'
import { Label } from '@radix-ui/react-label'
import { Select, SelectContent, SelectGroup, SelectLabel, SelectTrigger, SelectValue, SelectItem } from '../ui/select'
import { ArrowRightLeft } from 'lucide-react'
import { ColumnWithTasks } from '@/lib/supabase/models'

const MoveTaskForm = ({
    columns,
    idx,
    taskId,
    move
}: {
    columns: ColumnWithTasks[]
    idx: number
    taskId:string
    move: (taskId: string, newColumnId: string, newOrder: number) => Promise<void>
}) => {
    const [loading, setLoading] = useState<boolean>(false)
    const [isOpen, setIsOpen] = useState<boolean>(false)
    
    const handleMoveTask = async (e: any) => {
        setLoading(true);

        try {
            const formData = new FormData(e.currentTarget);
            const columnId = formData.get('column') as string;
            const targetColumn = columns.find(col => col.id.toString() === columnId)
            if (!targetColumn) {
                throw new Error('Target column not found')
            }
            const order = targetColumn?.tasks.length
            await move(taskId, columnId, order)
            setIsOpen(false)
        } catch (error) {
            throw new Error(`Failed to move task: ${error}`)
        } finally {
            setLoading(false)
        }
    }
    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant={'ghost'} size={'icon-sm'}>
                    <ArrowRightLeft />
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Move a task</DialogTitle>
                    <DialogDescription>
                        Choose the new column where you want to move the task. Click move task when you&apos;re
                        done.
                    </DialogDescription>
                </DialogHeader>
                <form className='grid gap-4' onSubmit={handleMoveTask}>
                    <div className="grid gap-4">
                        <div className='grid gap-3'>
                            <Label htmlFor="column">
                                Column
                            </Label>
                            <Select name='column' defaultValue={columns[idx].id.toString()} required>
                                <SelectTrigger className='w-full cursor-pointer'>
                                    <SelectValue placeholder='Choose a column'/>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>Column</SelectLabel>
                                        {columns.map((col) => (
                                            <SelectItem key={col.id} value={col.id.toString()}>{col.title}</SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button type='button' variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button type="submit">
                            {loading ? 'Moving' : 'Move Task'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default MoveTaskForm

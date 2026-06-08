'use client'

import React, { useState } from 'react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Button } from '../ui/button'
import { PlusIcon } from 'lucide-react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'

const CreateProjectForm = ({
    createBoard
} : {
    createBoard: (data: { title: string; description?: string; color?: string}) => Promise<void>
}) => {

    const [open, setOpen] = useState<boolean>(false)
    const [title, setTitle] = useState<string>('New Board');
    const [loading, setLoading] = useState<boolean>(false)
    const [description, setDescription] = useState<string>('');
    
    const handleCreateBoard = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true)

        try {
            await createBoard({title, description});
            setTitle("New Board")
            setDescription("")
            setOpen(false)
        } catch (error) {
            throw new Error(`Failed to create board: ${error}`)
        } finally{
            setLoading(false)
        }
        
    }
    
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant={'dotted'} size={'sm'} className='w-full'>
                    <PlusIcon />
                    Create Board
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Create a Board</DialogTitle>
                    <DialogDescription>
                        Fill the details below to create a board. Click create board when you&apos;re
                        done.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreateBoard} className='grid gap-4'>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="title">Board Title</Label>
                            <Input 
                                id="title" 
                                name="title"
                                type='text'
                                onChange={(e) => setTitle(e.target.value)}
                                value={title}
                                required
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
                                onChange={(e) => setDescription(e.target.value)}
                                value={description}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button type='button' variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Creating...' : 'Create Board'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default CreateProjectForm

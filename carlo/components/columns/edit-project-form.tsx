'use client'
import React, { useEffect, useState } from 'react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Button } from '../ui/button'
import { Ellipsis } from 'lucide-react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Board } from '@/lib/supabase/models'
import { Textarea } from '../ui/textarea'

const EditProjectForm = ({
    id,
    title,
    description,
    update,
} : {
    id:string;
    title:string;
    description: string,
    update: (boardId:string, updates: Partial<Board>) => Promise<void>
}) => {
    const [newTitle, setNewTitle] = useState<string>(title)
    const [newDescription, setNewDesription] = useState<string>(description)
    const [loading, setLoading] = useState<boolean>(false)
    const [isOpen, setIsOpen] = useState<boolean>(false)

    const handleUpdateBoard = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        if(!newTitle.trim() || !id ) return;

        try {
           await update(id, {
            title: newTitle,
            description: newDescription,
           })
           setIsOpen(false)
        } catch (error) {
            throw new Error(`Failed to update Project: ${error}`)
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant={'ghost'} size={'icon-sm'} onClick={() => {
                    setNewTitle(title)
                    setNewDesription(description)
                }}>
                    <Ellipsis />
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit Board</DialogTitle>
                    <DialogDescription>
                        Create New Title. Click save when you&apos;re done.
                    </DialogDescription>
                </DialogHeader>
                <form className='grid gap-4' onSubmit={handleUpdateBoard}>
                    <div className='grid gap-4'>
                        <div className="grid gap-3">
                            <Label htmlFor="title">Board Title</Label>
                            <Input 
                                id="title" 
                                name="title"
                                type='text'
                                onChange={(e) => setNewTitle(e.target.value)}
                                value={newTitle}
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
                                onChange={(e) => setNewDesription(e.target.value)}
                                value={newDescription}
                            />
                        </div>
                    </div>
                    
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button type='button' variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button type="submit">
                            {loading ? 'Saving...' : 'Save'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default EditProjectForm

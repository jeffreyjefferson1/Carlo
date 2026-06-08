'use client'
import React, { useState } from 'react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Pen } from 'lucide-react'
import { Button } from '../ui/button'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Column } from '@/lib/supabase/models'

const EditColumnForm = ({
    id,
    title,
    update
} : {
    id:string;
    title:string;
    update:(columnId: string, title: string) => Promise<Column | undefined>;
}) => {
    const [newTitle, setNewTitle] = useState<string>(title)
    const [loading, setLoading] = useState<boolean>(false)
    const [isOpen, setIsOpen] = useState<boolean>(false)

    const handleUpdateColumn = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        if(!newTitle.trim() || !id ) return;

        try {
           await update(id, newTitle)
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
                }}>
                    <Pen />
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit Column Title</DialogTitle>
                    <DialogDescription>
                        Create New Title. Click save when you&apos;re done.
                    </DialogDescription>
                </DialogHeader>
                <form className='grid gap-4' onSubmit={handleUpdateColumn}>
                    <div className='grid gap-4'>
                        <div className="grid gap-3">
                            <Label htmlFor="title">Column Title</Label>
                            <Input 
                                id="title" 
                                name="title"
                                type='text'
                                onChange={(e) => setNewTitle(e.target.value)}
                                value={newTitle}
                                required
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

export default EditColumnForm

'use client'
import React, { useState } from 'react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Button } from '../ui/button'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Column } from '@/lib/supabase/models'

const CreateColumnForm = ({
    createColumn
}: {
    createColumn: (title: string) => Promise<Column | undefined>
}) => {
    const [open, setOpen] = useState<boolean>(false)
    const [title, setTitle] = useState<string>('New Column');
    const [loading, setLoading] = useState<boolean>(false)
    
    const handleCreateColumn = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true)

        try {
            await createColumn(title);
            setTitle("New Column")
            setOpen(false)
        } catch (error) {
            throw new Error(`Failed to create column: ${error}`)
        } finally{
            setLoading(false)
        }
        
    }
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    New Column
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Create a Column</DialogTitle>
                    <DialogDescription>
                        Fill the details below to create a column. Click create column when you&apos;re
                        done.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreateColumn} className='grid gap-4'>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="title">Column Title</Label>
                            <Input 
                                id="title" 
                                name="title"
                                type='text'
                                onChange={(e) => setTitle(e.target.value)}
                                value={title}
                                required
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button type='button' variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Creating...' : 'Create Column'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default CreateColumnForm

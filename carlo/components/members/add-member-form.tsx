'use client'
import React, { useEffect, useState } from 'react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Button } from '../ui/button'
import { Label } from '../ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '../ui/select'
import { Input } from '../ui/input'

type UserOption = {
    id: string
    email: string
    name?: string
}

const AddMemberForm = ({
    invite
} : {
    invite: (memberData: {
        user_id: string;
        role: "member" | "admin";
        status: "invited" | "active";
    }) => Promise<void>
}) => {

    const [loading, setLoading] = useState<boolean>(false)
    const [isOpen, setIsOpen] = useState<boolean>(false)

    const [emailQuery, setEmailQuery] = useState('')
    const [results, setResults] = useState<UserOption[]>([])
    const [selectedUserId, setSelectedUserId] = useState<string | null>(null)

    useEffect(() => {
        if(emailQuery.length < 2) {
            setResults([])
        }

        const controller = new AbortController()

        fetch(`/api/users/search?q=${encodeURIComponent(emailQuery)}`, {
            signal: controller.signal,
        })
        .then(res => res.json())
        .then(setResults)
        .catch(() => {})

        return () => controller.abort()

    }, [emailQuery])

    const handleInviteMember = async (e: any) => {
        e.preventDefault();
        if (!selectedUserId) return
        
        setLoading(true)
        try {
            const formData = new FormData(e.currentTarget);
            const memberData = {
                user_id: selectedUserId,
                role: formData.get('role') as "member" | "admin",
                status: 'invited' as "invited" | "active",
            }
            await invite(memberData)
            setIsOpen(false)
            setEmailQuery('')
            setSelectedUserId(null)
        } catch (error) {
            throw new Error(`Failed to invite member: ${error}`)
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button size={'sm'} onClick={() => setEmailQuery('')}>
                    Invite Member
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Invite a member</DialogTitle>
                    <DialogDescription>
                        Fill the details below to invite a member to this organization. Click send invitation when you&apos;re
                        done.
                    </DialogDescription>
                    
                </DialogHeader>
                <form className='grid gap-4' onSubmit={handleInviteMember}>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="role">
                                Member Role
                            </Label>
                            <Select name='role' defaultValue='member'>
                                <SelectTrigger className='w-full cursor-pointer'>
                                    <SelectValue placeholder='Choose member role'/>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>Roles</SelectLabel>
                                        <SelectItem value="member">Member</SelectItem>
                                        <SelectItem value="admin">Admin</SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="email">Email Address</Label>
                            <div className='relative'>
                                <Input 
                                    value={emailQuery}
                                    onChange={(e) => {
                                        setEmailQuery(e.target.value)
                                        setSelectedUserId(null)
                                    }}
                                    required
                                    placeholder='Enter Email Address'
                                />
                                {results.length > 0 && !selectedUserId && (
                                    <div className='absolute z-10 mt-1 w-full p-2 rounded-md border bg-background shadow max-h-30 overflow-y-scroll'>
                                        {results.map(user => (
                                            <Button
                                                variant={'ghost'}
                                                size={'lg'}
                                                type="button"
                                                className='w-full justify-start items-center flex gap-1 px-2'
                                                key={user.id}
                                                onClick={() => {
                                                    setEmailQuery(user.email)
                                                    setSelectedUserId(user.id)
                                                    setResults([])
                                                }}
                                            >
                                                {user.name && (
                                                    <div className='rounded-full w-9 h-9 bg-primary flex items-center justify-center'>
                                                        {user?.name[0]}
                                                    </div>
                                                )}
                                                <div className='flex flex-col justify-center items-baseline'>
                                                    <span className='text-sm'>{user.email}</span>
                                                    {user.name && (
                                                        <span className='text-xs text-muted-foreground'>{user.name}</span>
                                                    )}
                                                </div>
                                                
                                            </Button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button type='button' variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Sending...' : 'Send Invitation'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default AddMemberForm

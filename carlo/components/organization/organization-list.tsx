"use client"

import React from 'react'
import OrganizationLoader from '@/components/organization/organization-loader'
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card'
import { useOrgs } from '@/hooks/use-organization'
import { cn } from '@/lib/utils'
import { Boxes, Crown } from 'lucide-react'
import Link from 'next/link'
import { useUser } from '@clerk/nextjs'

const OrganizationList = () => {
    const { organizations, loading, error} = useOrgs();
    const {user} = useUser()
    if(loading) {
        return (
            <OrganizationLoader />
        )
    }

    if(error) {
        return (
            <div className='flex flex-1 items-center justify-center'>
                <div>
                    <h2>Error Loading Organizations</h2>
                    <p>{error}</p>
                </div>
            </div>
        )
    }

    return (
        <>
            {organizations.length === 0 ? (
                <div className='flex flex-1 justify-center items-center h-full'>
                    No Organizations Yet
                </div>
            ) : (
                <div className={cn(
                    'grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4',
                )}>
                    {organizations.map((org) => (
                        <Link 
                            href={`/org/${org.id}/boards`} 
                            key={org.id} 
                            className='*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:shadow-xs'
                        >
                            <Card className="@container/card rounded-md py-4 hover:border-primary">
                                <CardContent className='flex items-center gap-2 px-4 w-full'>
                                    <div className="rounded-full bg-primary text-primary-foreground w-10 aspect-square flex items-center justify-center">
                                        <Boxes size={20}/>
                                    </div>
                                    <div className='w-full'>
                                        <CardTitle className="w-full text-sm font-semibold tabular-nums flex items-center justify-between gap-1">
                                            <span>
                                                {org.name}
                                            </span>
                                            {user?.id === org.user_id && (
                                                <Crown size={16} className='text-yellow-500'/>
                                            )}
                                        </CardTitle>
                                        <CardDescription className='text-xs font-medium space-x-1 flex items-center'>
                                            <span>Free plan</span>
                                            <span>○</span>
                                            <span>1 Board</span>
                                        </CardDescription>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            )}
        </>
    )
}

export default OrganizationList

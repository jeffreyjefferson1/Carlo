import React from 'react'
import { SidebarMenuButton } from '../ui/sidebar'
import { ChevronsUpDown } from 'lucide-react'
import { Skeleton } from '../ui/skeleton'

const OrgLoader = () => {
  return (
    <SidebarMenuButton
        size="lg"
        className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground cursor-pointer"
    >
        <Skeleton className="size-8 rounded-full" />
        <div className="grid flex-1 gap-1 text-left">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-1/3" />
        </div>
        <ChevronsUpDown className="ml-auto" />
    </SidebarMenuButton>
  )
}

export default OrgLoader

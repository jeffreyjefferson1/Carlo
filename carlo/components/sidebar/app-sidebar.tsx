'use client'

import {
  Sidebar,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar"
import Navigation from "./navigation"
import { UserButton } from "@clerk/nextjs"
import { OrgSwitcher } from "./org-switcher"

export const AppSidebar = ({
    orgId
}: {
    orgId:string
}) => {
    
    return (
        <Sidebar className="group" variant="inset" collapsible="icon">
            <SidebarHeader>
                <OrgSwitcher orgId={orgId}/>
            </SidebarHeader>
            <Navigation orgId={orgId}/>
            <SidebarFooter>
                <UserButton 
                    showName
                    appearance={{
                        elements: {
                            rootBox: 'w-full! h-8!',
                            userButtonTrigger: 'w-full! p-2! hover:bg-sidebar-accent! hover:text-sidebar-accent-foreground! group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2!',
                            userButtonBox: 'w-full! flex-row-reverse! justify-end! gap-2! group-data-[collapsible=icon]:justify-center! text-sidebar-foreground!',
                            userButtonOuterIdentifier: 'pl-0! group-data-[collapsible=icon]:hidden!',
                        }
                    }}
                />
            </SidebarFooter>
            {/* <SidebarRail /> */}
        </Sidebar>
    )
}

export default AppSidebar
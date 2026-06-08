"use client"

import { ChevronsUpDown, Plus } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { useOrg, useOrgs } from "@/hooks/use-organization"
import { usePathname, useRouter } from "next/navigation"
import OrgLoader from "./org-loader"

export function OrgSwitcher({
  orgId
}: {
  orgId:string
}) {
    const { isMobile } = useSidebar()
    const router = useRouter()
    const pathname = usePathname()
    
    const {organization} = useOrg(orgId)
    const { organizations, loading, error} = useOrgs();
    const activeOrg = organization;

    

    return (
        <SidebarMenu>
            <SidebarMenuItem>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        {!activeOrg || loading ? (
                            <OrgLoader />
                        ) : (
                            <SidebarMenuButton
                                size="lg"
                                className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground cursor-pointer"
                            >
                                <div className="bg-neutral-800 text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-full">
                                    {activeOrg.name[0]}
                                </div>
                                <div className="grid flex-1 text-left text-sm leading-tight">
                                    <span className="truncate font-medium">{activeOrg.name}</span>
                                    <span className="truncate text-xs">Free</span>
                                </div>
                                <ChevronsUpDown className="ml-auto" />
                            </SidebarMenuButton>
                        )}
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
                        align="start"
                        side={isMobile ? "bottom" : "right"}
                        sideOffset={4}
                    >
                        <DropdownMenuLabel className="text-muted-foreground text-xs">
                            Organizations
                        </DropdownMenuLabel>
                        {organizations.map((org, index) => (
                            <DropdownMenuItem
                                key={org.id}
                                onClick={() => {
                                    let newPath: string;
                                    
                                    const boardPath = pathname.match(/^\/org\/[^/]+\/boards\/[^/]+/);
                                    if(boardPath){
                                        newPath = pathname.replace(/^\/org\/[^/]+\/boards\/[^/]+/, `/org/${org.id}/boards`);
                                    } else {
                                        newPath = pathname.replace(/\/org\/[^/]+/, `/org/${org.id}`);
                                    }
                                    
                                    router.push(newPath);
                                }}
                                className="gap-2 p-2 cursor-pointer"
                            >
                                <div
                                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-medium leading-none"
                                >
                                    {org.name.charAt(0).toUpperCase()}
                                    </div>
                                <span className="overflow-x-hidden truncate">
                                    {org.name}
                                </span>
                                <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>
                            </DropdownMenuItem>
                        ))}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                            className="gap-2 p-2 cursor-pointer"
                            onClick={() => router.push('/organizations')}
                        >
                            <div className="text-muted-foreground font-medium">All Organizations</div>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                            className="gap-2 p-2 cursor-pointer"
                            onClick={() => router.push('/create')}
                        >
                            <Plus className="size-4" />
                            <div className="text-muted-foreground font-medium">Create Organization</div>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarMenuItem>
        </SidebarMenu>
    )
}

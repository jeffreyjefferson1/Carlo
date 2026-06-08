'use client'

import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils";
import { CreditCard, Inbox, Presentation, Users, } from "lucide-react"
import Link from "next/link";
import { usePathname } from "next/navigation";



const Navigation = ({
    orgId
} : {
    orgId:string
}) => {
    const CustomerSupportMenu = [
        {
            title: 'Boards',
            pathname: `/org/${orgId}/boards`,
            icon: Presentation
        },
        {
            title: 'Conversations',
            pathname: `/org/${orgId}/conversations`,
            icon: Inbox
        },
    ];

    const AccountMenu = [
        {
            title: 'Members',
            pathname: `/org/${orgId}/members`,
            icon: Users
        },
        {
            title: 'Plan & Billing',
            pathname: `/org/${orgId}/billing`,
            icon: CreditCard
        },
    ];
    const pathname = usePathname();

    const isActive = (url: string) => {
        if(url === '/'){
            return pathname === '/';
        }

        return pathname.startsWith(url)
    }

    return (
        <SidebarContent>
            <SidebarGroup>
                <SidebarGroupLabel>
                    Organization
                </SidebarGroupLabel>
                <SidebarGroupContent>
                    <SidebarMenu>
                        {CustomerSupportMenu.map((item) => (
                            <SidebarMenuItem key={item.title}>
                                <SidebarMenuButton 
                                    asChild
                                    isActive={isActive(item.pathname)}
                                    tooltip={item.title}
                                    className={cn(
                                        isActive(item.pathname) && "bg-sidebar-primary! text-sidebar-accent! hover:bg-primary!"
                                    )}
                                >
                                    <Link href={item.pathname}>
                                        <item.icon className="size-4"/>
                                        <span>{item.title}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarGroupContent>
            </SidebarGroup>
            {/* <SidebarGroup>
                <SidebarGroupLabel>
                    Settings
                </SidebarGroupLabel>
                <SidebarGroupContent>
                    <SidebarMenu>
                        {ConfigurationMenu.map((item) => (
                            <SidebarMenuItem key={item.title}>
                                <SidebarMenuButton 
                                    asChild
                                    isActive={isActive(item.pathname)}
                                    className={cn(
                                        isActive(item.pathname) && "bg-sidebar-primary! text-sidebar-accent! hover:bg-primary!"
                                    )}
                                >
                                    <Link href={item.pathname}>
                                        <item.icon className="size-4"/>
                                        <span>{item.title}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarGroupContent>
            </SidebarGroup> */}
            <SidebarGroup>
                <SidebarGroupLabel>
                    Settings
                </SidebarGroupLabel>
                <SidebarGroupContent>
                    <SidebarMenu>
                        {AccountMenu.map((item) => (
                            <SidebarMenuItem key={item.title}>
                                <SidebarMenuButton 
                                    asChild
                                    isActive={isActive(item.pathname)}
                                    tooltip={item.title}
                                    className={cn(
                                        isActive(item.pathname) && "bg-sidebar-primary! text-sidebar-accent! hover:bg-primary!"
                                    )}
                                >
                                    <Link href={item.pathname}>
                                        <item.icon className="size-4"/>
                                        <span>{item.title}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarGroupContent>
            </SidebarGroup>
        </SidebarContent>
    )
}

export default Navigation

import { cookies } from 'next/headers';
import { SidebarInset, SidebarProvider, SidebarTrigger } from '../ui/sidebar';
import AppSidebar from '../sidebar/app-sidebar';
import { Separator } from '../ui/separator';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '../ui/breadcrumb';
import { ModeToggle } from '../mode-toggle';


export const DashboardLayout = async ({
    children,
    orgId,
} : {
    children:React.ReactNode,
    orgId:string,
}) => {
    const sidebarCookie = await cookies();
    const defaultOpen = sidebarCookie.get("sidebar_state")?.value === "true"
    // console.log('dashboard: org id is ', orgId)
    
    return (
        <SidebarProvider 
            defaultOpen={defaultOpen}
            style={
                {
                "--sidebar-width": "calc(var(--spacing) * 72)",
                "--header-height": "calc(var(--spacing) * 12)",
                } as React.CSSProperties
            }
        >
            <AppSidebar orgId={orgId}/>
            <SidebarInset className='dark:border dark:border-border/30'>
                <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height) dark:border-border/30">
                    <div className="flex items-center gap-2 px-4">
                        <SidebarTrigger className="-ml-1" />
                        <Separator
                            orientation="vertical"
                            className="mr-2 data-[orientation=vertical]:h-4"
                        />
                        <ModeToggle className='size-7 -ml-2'/>
                        <Separator
                            orientation="vertical"
                            className="mr-2 data-[orientation=vertical]:h-4"
                        />
                        <Breadcrumb>
                            <BreadcrumbList>
                                <BreadcrumbItem className="hidden md:block">
                                    <BreadcrumbLink href="#">
                                        Carlo
                                    </BreadcrumbLink>
                                </BreadcrumbItem>
                                {/* <BreadcrumbSeparator className="hidden md:block" />
                                <BreadcrumbItem>
                                    <BreadcrumbPage>
                                        TODO: add dynamic data later
                                        Data Fetching
                                    </BreadcrumbPage>
                                </BreadcrumbItem> */}
                                {/* TODO: Dynamic BreadCrumbs */}
                            </BreadcrumbList>
                        </Breadcrumb>
                    </div>
                </header>
                <main className="flex flex-1 flex-col">
                    {children}
                </main>
            </SidebarInset>
        </SidebarProvider>
    )
}


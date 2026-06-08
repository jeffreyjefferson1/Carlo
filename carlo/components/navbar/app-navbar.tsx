'use client'
import { UserButton } from "@clerk/nextjs"
import { usePathname } from "next/navigation"
import { ModeToggle } from "../mode-toggle";
import { Separator } from "../ui/separator";
import Link from "next/link";
import { Button } from "../ui/button";
import { Mail, Send } from "lucide-react";

const AppNavbar = () => {
    const pathname = usePathname();
    return (
        <nav className="flex shrink-0 h-12 items-center border-b">
            <div className="flex items-center justify-between h-full pr-3 flex-1 overflow-x-auto gap-x-8 pl-4">
                <div className="flex items-center gap-2">
                    <Link href={'/organizations'}>
                        <div className="font-bold text-primary">
                            Carlo
                        </div>
                    </Link>
                    
                    <div className="flex gap-2">
                        <span className="font-normal">/</span>
                        {pathname === '/create' ? (
                            <span className="font-medium">
                                Create Organization
                            </span>
                        ) : pathname === '/invites' ? (
                            <span className="font-medium">
                                Invites
                            </span>
                        ) : (
                            <span className="font-medium">
                                Organizations
                            </span>
                        )}
                        
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Link href={'/invites'}>
                        <Button variant={'ghost'} size={'icon-sm'} className="rounded-full">
                            <Mail />
                        </Button>
                    </Link>
                    <Separator
                        orientation="vertical"
                        className=" data-[orientation=vertical]:h-4"
                    />
                    <ModeToggle className="rounded-full"/>
                    <Separator
                        orientation="vertical"
                        className="mr-2 data-[orientation=vertical]:h-4"
                    />
                    <UserButton />
                </div>
            </div>
        </nav>
    )
}

export default AppNavbar

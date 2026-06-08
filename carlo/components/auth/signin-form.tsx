'use client'
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldGroup,
  FieldSeparator,
} from "@/components/ui/field"

import * as Clerk from '@clerk/elements/common'
import * as SignIn from '@clerk/elements/sign-in'
import { PenIcon } from "lucide-react"

export function SignInForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
    const router = useRouter();
    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <SignIn.Root>
                <SignIn.Step name="start">
                    <Card>
                        <CardHeader className="text-center">
                            <CardTitle className="text-xl">
                                    Welcome to Carlo
                            </CardTitle>
                            <CardDescription>
                                Sign in with your Google account
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <FieldGroup>
                                <Field>
                                    <Clerk.Connection 
                                        name="google" 
                                        className={cn(
                                            "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
                                            "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
                                            "h-9 px-4 py-2 has-[>svg]:px-3 cursor-pointer",
                                        )}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                            <path
                                            d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                                            fill="currentColor"
                                            />
                                        </svg>
                                        Sign in with Google
                                    </Clerk.Connection>
                                </Field>
                                <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
                                    Or continue with
                                </FieldSeparator>
                                <Field>
                                    <Clerk.Field name="identifier">
                                        <Clerk.Label
                                            className={cn(
                                                "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
                                                "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50",
                                                "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border *:data-[slot=field]:p-4",
                                                "has-data-[state=checked]:bg-primary/5 has-data-[state=checked]:border-primary dark:has-data-[state=checked]:bg-primary/10",  
                                            )}
                                        >
                                            Email
                                        </Clerk.Label>
                                        <Clerk.Input 
                                            className={cn(
                                                "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
                                                "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
                                                "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
                                            )}
                                        />
                                        <Clerk.FieldError />
                                    </Clerk.Field>
                                    
                                </Field>
                                <Field>
                                    <SignIn.Action 
                                        submit
                                        className={cn(
                                            "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
                                            "bg-primary text-primary-foreground hover:bg-primary/90",
                                            "h-9 px-4 py-2 has-[>svg]:px-3 cursor-pointer",
                                        )}
                                    >
                                        Continue
                                    </SignIn.Action>
                                </Field>
                            </FieldGroup>
                        </CardContent>
                    </Card>
                </SignIn.Step>
                <SignIn.Step name="verifications">
                    <SignIn.Strategy name="email_code">
                        <Card>
                            <CardHeader className="text-center">
                                <CardTitle className="text-xl">
                                    Check your email
                                </CardTitle>
                                <CardDescription>
                                    <span>
                                        We sent a code to <SignIn.SafeIdentifier />
                                    </span>
                                    <SignIn.Action 
                                        navigate='start'
                                        className={cn(
                                            "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-3 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
                                            "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
                                            "size-6 ml-2 cursor-po",
                                        )}
                                    >
                                        <PenIcon />
                                    </SignIn.Action>
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <FieldGroup>
                                    <Field>
                                        <Clerk.Field name="code">
                                            <Clerk.Label
                                                className={cn(
                                                    "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
                                                    "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50",
                                                    "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border *:data-[slot=field]:p-4",
                                                    "has-data-[state=checked]:bg-primary/5 has-data-[state=checked]:border-primary dark:has-data-[state=checked]:bg-primary/10",  
                                                )}
                                            >
                                                Email Code
                                            </Clerk.Label>
                                            <Clerk.Input
                                                type="otp"
                                                className={cn(
                                                    "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
                                                    "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
                                                    "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
                                                )}
                                            />
                                            <Clerk.FieldError />
                                        </Clerk.Field>
                                    </Field>
                                    <Field>
                                        <SignIn.Action 
                                            submit
                                            className={cn(
                                                "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
                                                "bg-primary text-primary-foreground hover:bg-primary/90",
                                                "h-9 px-4 py-2 has-[>svg]:px-3 cursor-pointer",
                                            )}
                                        >
                                            Continue
                                        </SignIn.Action>
                                    </Field>
                                </FieldGroup>
                            </CardContent>
                        </Card>
                    </SignIn.Strategy>
                </SignIn.Step>
            </SignIn.Root>
        </div>
    )
}

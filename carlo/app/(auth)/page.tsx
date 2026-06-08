import { Button } from "@/components/ui/button";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { redirect } from "next/navigation";

export default function Home() {
  redirect('/sign-in')
  return (
    <div>
      <SignInButton>
        <Button>
          Sign In
        </Button>
      </SignInButton>
      <SignUpButton>
        <Button>
          Sign Up
        </Button>
      </SignUpButton>
    </div>
  );
}

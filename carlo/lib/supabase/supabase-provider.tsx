'use client'

import { createContext, useContext, useEffect, useState } from "react"
import { createClient, SupabaseClient } from "@supabase/supabase-js"
import { useSession } from "@clerk/nextjs";

type SupabaseContext={
    supabase: SupabaseClient | null;
    isLoaded: boolean;
}
const Context = createContext<SupabaseContext>({
    supabase: null, 
    isLoaded:false
})

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export default function SupabaseProvider({
    children
} : {children: React.ReactNode}){
    const {session} = useSession();
    const [supabase, setSupabase] = useState<SupabaseClient | null>(null)
    const [isLoaded, setIsLoaded] = useState<boolean>(false)
    
    useEffect(() => {
        if(!session) return;
        const client = createClient(
            supabaseUrl!,
            supabaseKey!,
            {
                accessToken: async () => session?.getToken() ?? null,
            }
        );

        setSupabase(client);
        setIsLoaded(true);
    }, [session])

    return <Context.Provider value={{supabase, isLoaded}}>
        {/* {isLoaded ? children : <div>Loading...</div>} */}
        {children}
    </Context.Provider>
}

export const useSupabase = () => {
    const context = useContext(Context);
    if (context === undefined){
        throw new Error ("useSupabase needs to be inside supabase provider")
    }

    return context;
}




//this is used instead of client.ts  since clerk is being integrated
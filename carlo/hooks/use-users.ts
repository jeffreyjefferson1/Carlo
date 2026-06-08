"use client"

import { userCache } from "@/lib/cache/user-cache";

export function useUsers(){
    async function loadUsers(userIds: string[]){
        if(userIds.length === 0) return;

        const uniqueIds = Array.from(new Set(userIds));

        const missingUserIds = uniqueIds.filter(
            (id) => !userCache.has(id)
        );

        if(missingUserIds.length===0) return;

        const res = await fetch('/api/users', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({userIds: missingUserIds}),
        });

        if(!res.ok) {
            throw new Error("Failed to fetch users")
        }

        const { users } = await res.json()

        users.forEach((u: {id: string, firstName: string, lastName: string}) => {
            userCache.set(u.id,{
                firstName: u.firstName,
                lastName: u.lastName
            })
        });
    }

    function getUser(userId: string){
        return userCache.get(userId)
    }

    return {
        loadUsers,
        getUser
    }
}
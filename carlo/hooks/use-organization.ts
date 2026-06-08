'use client'

import { boardDataService, memberService, organizationDataService, organizationService } from "@/lib/services"
import { useSupabase } from "@/lib/supabase/supabase-provider";
import { useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { BoardWithUser, Member, MemberWithOrganization, Organization } from "@/lib/supabase/models";
import { useUsers } from "./use-users";

export function useOrgs(){
    const { user } = useUser();
    const { supabase } = useSupabase();

    const [organizations, setOrganizations] = useState<Organization[]>([])
    const [invites, setInvites] = useState<MemberWithOrganization[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if(user){
           loadOrgs()
           loadInvites()
        }
    }, [user, supabase])

    async function loadOrgs(){
        if(!user) return;
        try {
            setLoading(true)
            setError(null)
            const data = await organizationService.getAllOrganizations(supabase!)
            setOrganizations(data)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load organizations')
        } finally {
            setLoading(false)
        }
    }
    
    async function createOrg(name: string) {
        if (!user) throw new Error("User not authenticated")
        if (!supabase) throw new Error("Supabase not ready")

        try {
            const newOrganization = await organizationService.createOrganization(
                supabase,
                {
                    name: name,
                    user_id: user.id
                }
            )
            setOrganizations((prev) => [newOrganization, ...prev])
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to create organization")
        }
    }

    async function loadInvites(){
        if(!user) return;
        try {
            setLoading(true)
            setError(null)
            const data = await memberService.getInvites(supabase!, user.id)
            setInvites(data)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load invites')
        } finally {
            setLoading(false)
        }
    }

    async function acceptInvite(membershipId: string){
        try {
            const acceptedInvites = await memberService.acceptInvite(
                supabase!,
                membershipId
            )
            setInvites((prev) =>
                prev.filter((invite) => invite.id !== membershipId)
            );

            return acceptedInvites
        } catch (error) {
            setError(error instanceof Error ? error.message : 'Failed to accept invite')
        }
    }

    return {
        createOrg, 
        organizations,
        invites,
        acceptInvite,
        loading, 
        error
    }
}

export function useOrg(orgId:string){
    const { supabase } = useSupabase();
    const { user } = useUser();

    const [organization, setOrganization] = useState<Organization | null>(null)
    const [members, setMembers] = useState<Member[]>([])
    const [boards, setBoards] = useState<BoardWithUser[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const {loadUsers, getUser} = useUsers()

    useEffect(() => {
        if(orgId){
           loadOrg()
        }
    }, [orgId, supabase])

    async function loadOrg(){
        if(!orgId) return;
        try {
            setLoading(true)
            setError(null)
            const data = await organizationDataService.getOrganizationWithBoardsAndMembers(supabase!, orgId)
            setOrganization(data.organization)
            setMembers(data.members)
            await loadUsers(data.boards.map((b) => b.user_id))
            const boardWithUsers = data.boards.map((board) => ({
                ...board,
                user: getUser(board.user_id)
            }));

            setBoards(boardWithUsers)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load organization')
        } finally {
            setLoading(false)
        }
    }

    async function createBoard(boardData: {
        title: string,
        description?: string,
        color?: string
    }){
        if (!user) throw new Error("User not authenticated");
        if (!supabase) throw new Error("Supabase not ready");
        
        try {
            const newBoard = await boardDataService.createBoardWithDefaultColumns(
                supabase,
                {
                ...boardData,
                userId: user?.id,
                orgId: orgId
                }
            )
            setBoards((prev) => [
                {
                    ...newBoard,
                    user: {
                        firstName: user.firstName,
                        lastName: user.lastName
                    }
                }, 
                ...prev,
            ]);
            
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to create board")
        }
    }

    async function addMember(memberData: {
        user_id:string
        role:'member' | 'admin';
        status: 'invited' | 'active';
    }){
        if (!user) throw new Error("User not authenticated");
        if (!supabase) throw new Error("Supabase not ready");

        try {
            const newMember = await memberService.addMember(
                supabase,
                {
                    ...memberData,
                    org_id: orgId
                }
            )

            setMembers((prev) => [
                newMember, ...prev,
            ]);
        } catch (error) {
            setError(error instanceof Error ? error.message : 'Failed to add member')
        }
    }

    return {
        organization,
        addMember,
        members,
        createBoard,
        boards,
        loading,
        error
    }
}
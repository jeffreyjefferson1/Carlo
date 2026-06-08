import { SupabaseClient } from "@supabase/supabase-js"
import { Board, Column, Member, MemberWithOrganization, Organization, Task } from "./supabase/models";

export const organizationService = {
    async getOrganization(supabase: SupabaseClient, orgId: string): Promise<Organization> {
        const {data, error} = await supabase
            .from("organizations")
            .select("*")
            .eq("id", orgId)
            .single();

        if(error) throw error;

        return data;
    },

    async getAllOrganizations(supabase: SupabaseClient): Promise<Organization[]> {
        const {data, error} = await supabase
            .from("organizations")
            .select("*")
            .order("created_at", {ascending: false});

        if(error) throw error;

        return data || [];
    },

    async createOrganization(supabase: SupabaseClient, organization: Omit<Organization, "id" | "created_at">): Promise<Organization> {
        const {data, error} = await supabase
            .from("organizations")
            .insert(organization)
            .select()
            .single();

        if(error) throw error;

        return data!;
    },
};

export const memberService = {
    async getMembers(supabase: SupabaseClient, orgId: string): Promise<Member[]> {
        const {data, error} = await supabase
            .from("organization_members")
            .select("*")
            .eq("org_id", orgId)
            .order("created_at", {ascending: false});

        if(error) throw error;

        return data || [];
    },

    async addMember(supabase: SupabaseClient, member: Omit<Member, 'id' | 'created_at' >): Promise<Member> {
        const {data, error} = await supabase
        .from("organization_members")
        .insert(member)
        .select()
        .single();

        if(error) throw error;

        return data!;
    },

    async getInvites(supabase: SupabaseClient, userId: string): Promise<MemberWithOrganization[]> {
        const {data, error} = await supabase
            .from('organization_members')
            .select(
                `
                *,
                organization:organizations (
                    id,
                    name
                )
                `
            )
            .eq('user_id', userId)
            .eq('status', 'invited')
            .order("created_at", {ascending: false});

            if(error) throw error;

            return data || [];
    },

    async acceptInvite(supabase: SupabaseClient, membershipId: string, status: 'invited' | 'active' = 'active'): Promise<Member[]>{
        const {data, error} = await supabase
            .from('organization_members')
            .update({status})
            .eq("id", membershipId)
            .select()
            .single()

        if(error) throw error;

        return data!;
    }
};

export const boardService = {
    async getBoard(supabase: SupabaseClient, boardId: string): Promise<Board> {
        const {data, error} = await supabase
            .from("boards")
            .select("*")
            .eq("id", boardId)
            .single();

        if(error) throw error;

        return data;
    },

    async getBoards(supabase: SupabaseClient, orgId: string): Promise<Board[]> {
        const {data, error} = await supabase
            .from("boards")
            .select("*")
            .eq("org_id", orgId)
            .order("created_at", {ascending: false});

        if(error) throw error;

        return data || [];
    },

    async createBoard(supabase: SupabaseClient, board: Omit<Board, 'id' | 'created_at' | 'updated_at'>): Promise<Board> {
        const {data, error} = await supabase
            .from("boards")
            .insert(board)
            .select()
            .single()

        if(error) throw error;

        return data!;
    },

    async updateBoard(supabase: SupabaseClient, boardId: string, updates: Partial<Board>) : Promise<Board> {
        const {data, error} = await supabase
            .from("boards")
            .update({...updates, updated_at: new Date().toISOString()})
            .eq("id", boardId)
            .select()
            .single()

        if(error) throw error;

        return data!;
    }
}

export const columnService = {
    async getColumns(supabase: SupabaseClient, boardId: string): Promise<Column[]> {
        const {data, error} = await supabase
            .from("columns")
            .select("*")
            .eq("board_id", boardId)
            .order("sort_order", {ascending: true});

        if(error) throw error;

        return data || [];
    },

    async createColumn(supabase: SupabaseClient, column: Omit<Column, 'id' | 'created_at'>): Promise<Column> {
        const {data, error} = await supabase
            .from("columns")
            .insert(column)
            .select()
            .single()

        if(error) throw error;

        return data!;
    },

    async updateColumnTitle(supabase: SupabaseClient, columnId: string, title:string) : Promise<Column> {
        const {data, error} = await supabase
            .from("columns")
            .update({title})
            .eq("id", columnId)
            .select()
            .single()

        if(error) throw error;

        return data!;
    }
}

export const taskService = {
    async getTasksByBoard(supabase: SupabaseClient, boardId: string): Promise<Task[]> {
        const {data, error} = await supabase
            .from("tasks")
            .select(
                `
                *,
                columns!inner(board_id)
                `
            )
            .eq("columns.board_id", boardId)
            .order("sort_order", {ascending: true});

        if(error) throw error;

        return data || [];
    },

    async createTask(supabase: SupabaseClient, task: Omit<Task, 'id' | 'created_at' >): Promise<Task> {
        const {data, error} = await supabase
            .from("tasks")
            .insert(task)
            .select()
            .single()

        if(error) throw error;

        return data!;
    },

    async moveTask(supabase: SupabaseClient, taskId: string, newColumnId: string, newOrder: number): Promise<Task> {
        const {data, error} = await supabase
            .from("tasks")
            .update({ column_id: newColumnId, sort_order: newOrder})
            .eq("id", taskId)
            .select()
            .single()

        if(error) throw error;

        return data!;
    },

    async updateTask(supabase: SupabaseClient, taskId: string, updates: Partial<Task>) : Promise<Task> {
        const {data, error} = await supabase
            .from("tasks")
            .update({...updates})
            .eq("id", taskId)
            .select()
            .single()

        if(error) throw error;

        return data!;
    }
}


export const organizationDataService = {
    async getOrganizationWithBoardsAndMembers(supabase: SupabaseClient, orgId: string) {
        const [organization, boards, members] = await Promise.all([
            organizationService.getOrganization(supabase, orgId),
            boardService.getBoards(supabase, orgId),
            memberService.getMembers(supabase, orgId)
        ]);

        if(!organization) throw Error ("Organization not found");

        return {
            organization,
            boards,
            members
        }
    }
};

export const boardDataService = {
    async getBoardWithColumns(
        supabase: SupabaseClient,
        boardId: string
    ) {
        const [board, columns] = await Promise.all([
            boardService.getBoard(supabase, boardId),
            columnService.getColumns(supabase, boardId)
        ]);

        if(!board) throw Error("Board not found")

        const tasks = await taskService.getTasksByBoard(supabase, boardId)

        const columnsWithTasks = columns.map((column) => ({
            ...column,
            tasks: tasks.filter((task) => task.column_id === column.id)
        }))

        return{
            board,
            columns,
            columnsWithTasks
        }
    },

    async createBoardWithDefaultColumns(
        supabase: SupabaseClient,
        boardData: {
            userId:string,
            orgId:string,
            title: string,
            description?: string,
            color?:string,
        }
    ) {
        const board = await boardService.createBoard(supabase, {
            user_id: boardData.userId,
            org_id: boardData.orgId,
            title: boardData.title,
            description: boardData.description || null,
            color: boardData.color || "bg-blue-500"
        });

        const defaultColumns = [
            {title: "To Do", sort_order: 0},
            {title: "In Progress", sort_order: 1},
            {title: "Testing", sort_order: 2},
            {title: "Done", sort_order: 3},
        ];

        await Promise.all(
            defaultColumns.map((column) => 
                columnService.createColumn(supabase, {
                    ...column, 
                    board_id:board.id, 
                    user_id:board.user_id
                })
            )
        );

        return board;
    },
}


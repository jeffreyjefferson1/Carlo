export interface Organization {
    id: string;
    name: string;
    user_id: string;
    created_at: string;
}

export interface Member {
    id: string;
    user_id: string;
    org_id: string;
    role: 'member' | 'admin';
    status: 'invited' | 'active';
    created_at: string;
}

export interface MemberWithOrganization extends Member {
  organization: Pick<Organization, 'id' | 'name'>;
}


export interface Board {
    id: string;
    org_id: string;
    title: string;
    description: string | null;
    color: string;
    user_id: string;
    created_at: string;
    updated_at: string;
}

export interface Column {
    id: string;
    board_id: string;
    title: string;
    sort_order: number;
    user_id: string;
    created_at: string;
}

export interface Task {
    id: string;
    column_id: string;
    title: string;
    description: string | null
    assignee_id: string | null
    due_date: string | null
    priority: 'low' | 'medium' | 'high';
    sort_order: number;
    user_id: string;
    created_at: string;
}

export type ColumnWithTasks = Column & {
    tasks: TaskWithUser[];
}

export interface BoardWithUser extends Board {
    user?: {
        firstName: string | null
        lastName: string | null
    }
}

export interface TaskWithUser extends Task {
    user?: {
        firstName: string | null
        lastName: string | null
    }
    assignee?: {
        firstName: string | null
        lastName: string | null
    } 
}

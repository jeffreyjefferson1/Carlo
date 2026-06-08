'use client'
import { boardDataService, boardService, columnService, taskService } from "@/lib/services";
import { Board, Column, ColumnWithTasks, Task } from "@/lib/supabase/models";
import { useSupabase } from "@/lib/supabase/supabase-provider";
import { useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { useUsers } from "./use-users";

export function useBoard(boardId: string){
    const { supabase } = useSupabase();
    const { user } = useUser();

    const [board, setBoard] = useState<Board | null>(null)
    const [columns, setColumns] = useState<ColumnWithTasks[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const {loadUsers, getUser} = useUsers()

    useEffect(() => {
        if(boardId){
            loadBoard()
        }
    }, [boardId, supabase])

    async function loadBoard(){
        if(!boardId) return;
        try {
            setLoading(true)
            setError(null)
            const data = await boardDataService.getBoardWithColumns(
                supabase!,
                boardId
            )
            setBoard(data.board);
            
            await loadUsers(data.columnsWithTasks.flatMap((b) => b.tasks.map((t) => t.user_id)))
            
            const columnsWithTasksAndUsers = data.columnsWithTasks.map((col) => ({
                ...col,
                tasks: col.tasks.map((task) => ({
                    ...task,
                    user: getUser(task.user_id)
                }))
            }))

            setColumns(columnsWithTasksAndUsers)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load board')
        } finally {
            setLoading(false)
        }
    }

    async function updateBoard(boardId:string, updates: Partial<Board>){
        try {
            const updatedData = await boardService.updateBoard(
                supabase!,
                boardId,
                updates
            )
            setBoard(updatedData)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update board')
        }
    }

    async function createColumn(title:string){
        if(!board  || !user) throw new Error("Board not loaded")

        try {
            const newColumn = await columnService.createColumn(
                supabase!,
                {
                    board_id: board.id,
                    sort_order: columns.length,
                    title: title,
                    user_id: user.id
                }
            )
            setColumns((prev) => [...prev, {...newColumn, tasks: []}]);
            return newColumn;
        } catch (error) {
            setError(error instanceof Error ? error.message : 'Failed to create new column')
        }
    }

    async function updateColumn(columnId:string, title:string){
        try {
            const updatedColumns = await columnService.updateColumnTitle(
                supabase!,
                columnId,
                title
            )
            setColumns((prev) => 
                prev.map((col) => col.id===columnId ? {...col, ...updatedColumns} : col)

            )
            
            return updatedColumns
        } catch (error) {
            setError(error instanceof Error ? error.message : 'Failed to update column')
        }
    }

    async function createTask(
        columnId: string,
        taskData: {
            title: string,
            description?: string,
            assigneeId?: string,
            dueDate?: string,
            priority?: 'low' | 'medium' | 'high'
        }
    ){
        if (!user) throw new Error("User not authenticated");
        if (!supabase) throw new Error("Supabase not ready");

        try {
            const newTask = await taskService.createTask(
                supabase!,
                {
                    title: taskData.title,
                    description: taskData.description || null,
                    assignee_id: taskData.assigneeId || null,
                    due_date: taskData.dueDate || null,
                    column_id: columnId,
                    sort_order: columns.find(col => col.id === columnId)?.tasks.length || 0,
                    priority: taskData.priority || 'medium',
                    user_id: user?.id
                }
            )
            setColumns((prev) => 
                prev.map((col) => 
                    col.id === columnId ? {...col, tasks: [...col.tasks, {...newTask, user: {
                        firstName: user.firstName,
                        lastName: user.lastName
                    }}]} : col
                )
            )

            return newTask;
        } catch (error) {
            setError(error instanceof Error ? error.message : "Failed to create task")
        }
    }

    async function moveTask(
        taskId: string,
        newColumnId: string,
        newOrder: number
    ){
        const previousColumns = columns;
        setColumns((prev) => {
            const newColumns = structuredClone(prev);

            let taskToMove: Task | null = null;

            for(const col of newColumns){
                const taskIndex = col.tasks.findIndex((task) => task.id === taskId)
                if(taskIndex !== -1){
                    taskToMove = col.tasks[taskIndex]
                    col.tasks.splice(taskIndex, 1)
                    break;
                }
            }

            if(taskToMove) {
                const targetColumn = newColumns.find((col) => col.id === newColumnId)
                if(targetColumn) {
                    targetColumn.tasks.splice(newOrder, 0, taskToMove);
                }
            }

            return newColumns
        })
        try {
            await taskService.moveTask(supabase!, taskId, newColumnId, newOrder)
            
        } catch (error) {
            setColumns(previousColumns);
            setError(error instanceof Error ? error.message : "Failed to move task")
        }
    }

    async function updateTask(taskId:string, updates: Partial<Task>){
        try {
            const updatedTask = await taskService.updateTask(
                supabase!,
                taskId,
                updates
            )
            
            setColumns(prev => 
                prev.map(col => ({
                    ...col,
                    tasks: col.tasks.map(task => 
                        task.id === taskId
                        ? { ...task, ...updatedTask }
                        : task
                    )
                }))
            )

            return updatedTask
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update task')
        }
    }

    return {
        board,
        columns,
        setColumns,
        loading,
        error,
        updateBoard,
        createColumn,
        updateColumn,
        createTask,
        moveTask,
        updateTask
    }
}
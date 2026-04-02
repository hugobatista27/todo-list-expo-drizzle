import { useState, useEffect, useCallback } from 'react';
import { eq } from 'drizzle-orm';
import { tasks, type Task, type NewTask } from '../db/schema';
import { useDb } from '../db';
import { useDatabaseInit } from '../db/init';
import { generateId } from '../utils/id';

export function useTasks() {
  useDatabaseInit();
  const db = useDb();
  const [tasksList, setTasksList] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = useCallback(async () => {
    try {
      const allTasks = await db.select().from(tasks).orderBy(tasks.createdAt);
      setTasksList(allTasks);
    } catch (error) {
      console.error('Erro ao buscar tasks:', error);
    } finally {
      setLoading(false);
    }
  }, [db]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const addTask = async (description: string) => {
    const newTask: NewTask = {
      id: generateId(),
      description,
      done: false,
      createdAt: new Date(),
    };

    await db.insert(tasks).values(newTask);
    await fetchTasks();
    return newTask;
  };

  const toggleTask = async (task: Task) => {
    await db
      .update(tasks)
      .set({ done: !task.done })
      .where(eq(tasks.id, task.id));
    await fetchTasks();
  };

  const deleteTask = async (id: string) => {
    await db.delete(tasks).where(eq(tasks.id, id));
    await fetchTasks();
  };

  return { tasksList, loading, addTask, toggleTask, deleteTask };
}

import { useEffect } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import { tasks } from './schema';

export function useDatabaseInit() {
  const db = useSQLiteContext();

  useEffect(() => {
    async function init() {
      try {
        await db.execAsync(`
          CREATE TABLE IF NOT EXISTS tasks (
            id TEXT PRIMARY KEY NOT NULL,
            description TEXT NOT NULL,
            done INTEGER DEFAULT 0 NOT NULL,
            created_at INTEGER NOT NULL
          );
        `);
        console.log('Banco de dados inicializado com sucesso!');
      } catch (error) {
        console.error('Erro ao inicializar banco de dados:', error);
      }
    }

    init();
  }, [db]);
}

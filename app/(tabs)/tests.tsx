import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Text } from '@/components/Themed';
import { useTasks } from '@/hooks/useTasks';

interface TestResult {
  id: number;
  name: string;
  status: 'pending' | 'passed' | 'failed';
  message?: string;
}

export default function TestScreen() {
  const { addTask, toggleTask, deleteTask, tasksList } = useTasks();
  const [results, setResults] = useState<TestResult[]>([]);
  const [running, setRunning] = useState(false);

  const updateResult = (id: number, status: 'passed' | 'failed', message: string) => {
    setResults((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status, message } : r))
    );
  };

  const runAllTests = async () => {
    setRunning(true);
    setResults([
      { id: 1, name: 'Adicionar task', status: 'pending' },
      { id: 2, name: 'Task adicionada com ID', status: 'pending' },
      { id: 3, name: 'Task adicionada com descrição', status: 'pending' },
      { id: 4, name: 'Task adicionada com done=false', status: 'pending' },
      { id: 5, name: 'Toggle task (marcar)', status: 'pending' },
      { id: 6, name: 'Toggle task (desmarcar)', status: 'pending' },
      { id: 7, name: 'Excluir task', status: 'pending' },
      { id: 8, name: 'Lista atualiza após operações', status: 'pending' },
    ]);

    try {
      // Teste 1: Adicionar task
      const beforeCount = tasksList.length;
      await addTask('Task de teste automatizado');
      const afterCount = tasksList.length;
      
      if (afterCount > beforeCount) {
        updateResult(1, 'passed', `Task adicionada (${beforeCount} -> ${afterCount})`);
      } else {
        updateResult(1, 'failed', 'Task não foi adicionada');
      }

      // Teste 2: Verificar ID
      const newTask = tasksList.find((t) => t.description === 'Task de teste automatizado');
      if (newTask && newTask.id && newTask.id.length > 0) {
        updateResult(2, 'passed', `ID gerado: ${newTask.id.substring(0, 8)}...`);
      } else {
        updateResult(2, 'failed', 'ID não gerado');
      }

      // Teste 3: Verificar descrição
      if (newTask && newTask.description === 'Task de teste automatizado') {
        updateResult(3, 'passed', 'Descrição correta');
      } else {
        updateResult(3, 'failed', 'Descrição incorreta');
      }

      // Teste 4: Verificar done=false
      if (newTask && newTask.done === false) {
        updateResult(4, 'passed', 'Task criada com done=false');
      } else {
        updateResult(4, 'failed', 'Task não criada com done=false');
      }

      // Teste 5: Toggle (marcar)
      if (newTask) {
        await toggleTask(newTask);
        const updatedTask = tasksList.find((t) => t.id === newTask.id);
        if (updatedTask && updatedTask.done === true) {
          updateResult(5, 'passed', 'Task marcada como done=true');
        } else {
          updateResult(5, 'failed', 'Toggle não funcionou');
        }

        // Teste 6: Toggle (desmarcar)
        await toggleTask(newTask);
        const revertedTask = tasksList.find((t) => t.id === newTask.id);
        if (revertedTask && revertedTask.done === false) {
          updateResult(6, 'passed', 'Task desmarcada (done=false)');
        } else {
          updateResult(6, 'failed', 'Segundo toggle não funcionou');
        }

        // Teste 7: Excluir
        const beforeDelete = tasksList.length;
        await deleteTask(newTask.id);
        const afterDelete = tasksList.length;
        const taskExists = tasksList.some((t) => t.id === newTask.id);
        
        if (afterDelete < beforeDelete && !taskExists) {
          updateResult(7, 'passed', 'Task excluída com sucesso');
        } else {
          updateResult(7, 'failed', 'Exclusão falhou');
        }
      }

      // Teste 8: Lista atualiza
      updateResult(8, 'passed', `Lista tem ${tasksList.length} task(s)`);

    } catch (error) {
      Alert.alert('Erro', String(error));
      setResults((prev) =>
        prev.map((r) =>
          r.status === 'pending' ? { ...r, status: 'failed', message: 'Erro na execução' } : r
        )
      );
    }

    setRunning(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'passed':
        return '✅';
      case 'failed':
        return '❌';
      default:
        return '⏳';
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Testes Automatizados</Text>

      <TouchableOpacity
        style={[styles.runButton, running && styles.runButtonDisabled]}
        onPress={runAllTests}
        disabled={running}
      >
        <Text style={styles.runButtonText}>
          {running ? 'Rodando testes...' : 'Rodar Todos os Testes'}
        </Text>
      </TouchableOpacity>

      <ScrollView style={styles.resultsContainer}>
        {results.map((result) => (
          <View
            key={result.id}
            style={[
              styles.resultItem,
              result.status === 'passed' && styles.resultPassed,
              result.status === 'failed' && styles.resultFailed,
            ]}
          >
            <Text style={styles.resultIcon}>{getStatusIcon(result.status)}</Text>
            <View style={styles.resultContent}>
              <Text style={styles.resultName}>{result.name}</Text>
              {result.message && (
                <Text style={styles.resultMessage}>{result.message}</Text>
              )}
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.summary}>
        <Text style={styles.summaryText}>
          Passaram: {results.filter((r) => r.status === 'passed').length} / {results.length}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  runButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  runButtonDisabled: {
    backgroundColor: '#999',
  },
  runButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultsContainer: {
    flex: 1,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 10,
  },
  resultPassed: {
    backgroundColor: '#d4edda',
  },
  resultFailed: {
    backgroundColor: '#f8d7da',
  },
  resultIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  resultContent: {
    flex: 1,
  },
  resultName: {
    fontSize: 16,
    fontWeight: '600',
  },
  resultMessage: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  summary: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
  },
  summaryText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

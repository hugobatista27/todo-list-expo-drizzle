import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import { Text } from '@/components/Themed';
import { useTasks } from '@/hooks/useTasks';
import Colors from '@/constants/Colors';

export default function TabOneScreen() {
  const { tasksList, loading, addTask, toggleTask, deleteTask } = useTasks();
  const [description, setDescription] = useState('');

  const handleAddTask = async () => {
    if (!description.trim()) {
      Alert.alert('Atenção', 'Digite a descrição da task');
      return;
    }

    await addTask(description.trim());
    setDescription('');
  };

  const handleDeleteTask = (id: string) => {
    Alert.alert('Excluir', 'Tem certeza que deseja excluir esta task?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => deleteTask(id),
      },
    ]);
  };

  const renderTask = ({ item }: { item: typeof tasksList[0] }) => (
    <View style={styles.taskContainer}>
      <TouchableOpacity
        style={styles.checkbox}
        onPress={() => toggleTask(item)}
        activeOpacity={0.7}
      >
        <View style={[styles.checkboxInner, item.done && styles.checkboxChecked]} />
      </TouchableOpacity>

      <Text style={[styles.taskDescription, item.done && styles.taskDone]} numberOfLines={1}>
        {item.description}
      </Text>

      <TouchableOpacity
        onPress={() => handleDeleteTask(item.id)}
        activeOpacity={0.7}
      >
        <Text style={styles.deleteButton}>✕</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Carregando...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Minhas Tasks</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nova task..."
          placeholderTextColor="#999"
          value={description}
          onChangeText={setDescription}
          onSubmitEditing={handleAddTask}
          returnKeyType="done"
        />
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddTask}
          activeOpacity={0.7}
        >
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasksList}
        renderItem={renderTask}
        keyExtractor={(item) => item.id}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.emptyMessage}>Nenhuma task cadastrada</Text>
        }
      />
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
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10,
  },
  input: {
    flex: 1,
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  addButton: {
    width: 50,
    height: 50,
    backgroundColor: '#007AFF',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  taskContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkboxInner: {
    width: 14,
    height: 14,
    borderRadius: 3,
    backgroundColor: 'transparent',
  },
  checkboxChecked: {
    backgroundColor: '#007AFF',
  },
  taskDescription: {
    flex: 1,
    fontSize: 16,
    color: '#000'
  },
  taskDone: {
    textDecorationLine: 'line-through',
    opacity: 0.5,
  },
  deleteButton: {
    fontSize: 20,
    color: '#ff3b30',
    padding: 5,
  },
  emptyMessage: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    opacity: 0.5,
  },
});

import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import { Todo } from './types';

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    loadTodos();
  }, []);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  async function loadTodos() {
    const storedTodos = await AsyncStorage.getItem('TODOS');
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    }
  }

  async function saveTodos(todos: Todo[]) {
    await AsyncStorage.setItem('TODOS', JSON.stringify(todos));
  }

  function addTodo(title: string) {
    setTodos([
      ...todos,
      { id: Date.now(), title, done: false }
    ]);
  }

  function toggleTodo(id: number) {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, done: !todo.done }
          : todo
      )
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo List</Text>
      <TodoInput onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20
  }
});


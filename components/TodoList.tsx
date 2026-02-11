import { FlatList } from 'react-native';
import TodoItem from './TodoItem';
import { Todo } from '../types';

type Props = {
  todos: Todo[];
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
};

export default function TodoList({ todos, onToggle, onRemove }: Props) {
  return (
    <FlatList
      data={todos}
      keyExtractor={item => item.id.toString()}
      renderItem={({ item }) => (
        <TodoItem 
          todo={item} 
          onToggle={onToggle}
          onRemove={onRemove}
        />
      )}
    />
  );
}

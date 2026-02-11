import { Pressable, StyleSheet, Text } from 'react-native';
import { Todo } from '../types';

type Props = {
  todo: Todo;
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
};

export default function TodoItem({ todo, onToggle, onRemove }: Props) {
  return (
    <Pressable
      style={styles.item}
      onPress={() => onToggle(todo.id)}
      onLongPress={() => onRemove(todo.id)}
    >
      <Text style={[styles.text, todo.done && styles.done]}>
        {todo.title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 15,
    borderBottomWidth: 1
  },
  text: {
    fontSize: 18
  },
  done: {
    textDecorationLine: 'line-through',
    color: 'gray'
  }
});

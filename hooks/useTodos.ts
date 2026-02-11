import { useReducer } from 'react';
import { Todo } from '../types';

type Action =
  | { type: 'ADD'; payload: string }
  | { type: 'TOGGLE'; payload: number }
  | { type: 'REMOVE'; payload: number };

function todosReducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case 'ADD':
      return [
        ...state,
        { id: Date.now(), title: action.payload, done: false }
      ];

    case 'TOGGLE':
      return state.map(todo =>
        todo.id === action.payload
          ? { ...todo, done: !todo.done }
          : todo
      );

    case 'REMOVE':
      return state.filter(todo => todo.id !== action.payload);

    default:
      return state;
  }
}

export function useTodos() {
  const [todos, dispatch] = useReducer(todosReducer, []);

  function addTodo(title: string) {
    dispatch({ type: 'ADD', payload: title });
  }

  function toggleTodo(id: number) {
    dispatch({ type: 'TOGGLE', payload: id });
  }

  function removeTodo(id: number) {
    dispatch({ type: 'REMOVE', payload: id });
  }

  return {
    todos,
    addTodo,
    toggleTodo,
    removeTodo
  };
}

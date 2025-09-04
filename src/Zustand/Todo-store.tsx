import { create } from "zustand";
import { persist } from "zustand/middleware";

type TTodo = {
  id: number;
  title: string;
  isCompleted: boolean;
};

type TTodoStore = {
  todos: TTodo[];
  addTodo: (title: string) => void;
  deleteTodo: (id: number) => void;
  updateTodo: (id: number, newTitle: string) => void;
  markTodoAsComplete: (id: number) => void;
};

export const todoStore = create<TTodoStore>()(
  persist<TTodoStore>(
    (set) => ({
      todos: [],

      addTodo: (title) =>
        set((state) => {
          const newId = state.todos.length + 1;
          return {
            todos: [
              ...state.todos,
              {
                id: newId,
                title,
                isCompleted: false,
              },
            ],
          };
        }),

      deleteTodo: (id) =>
        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        })),

      updateTodo: (id, newTitle) =>
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, title: newTitle } : todo
          ),
        })),

      markTodoAsComplete: (id) =>
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, isCompleted: true } : todo
          ),
        })),
    }),
    {
      name: "my-todos", 
    }
  )
);

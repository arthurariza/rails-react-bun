import { createContext, ReactNode, useContext, useReducer } from "react";

type Todo = {
  id: number;
  task: string;
  done: boolean;
};

type TodoState = {
  todos: Todo[];
};

type Actions =
  | { type: "add"; todo: Todo }
  | { type: "toggle"; id: Todo["id"] }
  | { type: "delete"; id: Todo["id"] }
  | { type: "restore" };

const initialState: TodoState = { todos: [] };

const todoReducer = (state: TodoState, action: Actions): TodoState => {
  switch (action.type) {
    case "add":
      return { ...state, todos: state.todos.concat(action.todo) };
    case "toggle":
      return {
        ...state,
        todos: state.todos.map((t) =>
          t.id === action.id ? { ...t, done: !t.done } : t,
        ),
      };
    case "delete":
      return {
        ...state,
        todos: state.todos.filter((t) => t.id !== action.id),
      };
    case "restore":
      return initialState;
    default:
      throw new Error("Unknown action");
  }
};

type TodoContext = {
  state: TodoState;
  dispatch: React.Dispatch<Actions>;
};

const TodoContext = createContext<TodoContext | null>(null);

type TodoContextProps = {
  children: ReactNode;
};

export const TodoProvider = ({ children }: TodoContextProps) => {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  return <TodoContext value={{ state, dispatch }}>{children}</TodoContext>;
};

export const useTodoContext = () => {
  const context = useContext(TodoContext);

  if (!context) {
    throw new Error("useTodoContext must be used within a TodoProvider");
  }

  return context;
};

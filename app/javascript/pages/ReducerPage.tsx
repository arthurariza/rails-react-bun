import { useMemo, useReducer, useState } from "react";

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

const ReducerPage = () => {
  const [todo, setTodo] = useState<Todo>({
    id: Date.now(),
    task: "",
    done: false,
  });
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const [todoFilter, setTodoFilter] = useState<"all" | "done" | "active">(
    "all",
  );
  const [count, setCount] = useState(0);

  const addTodo = (todo: Todo) => dispatch({ type: "add", todo: todo });
  const toggle = (id: number) => dispatch({ type: "toggle", id: id });
  const deleteTodo = (id: number) => dispatch({ type: "delete", id: id });
  const restoreState = () => dispatch({ type: "restore" });

  const handleAddTodo = (todo: Todo) => {
    addTodo(todo);

    setTodo({ ...todo, task: "", done: false, id: Date.now() });
  };

  const filtetedTodosMemo = useMemo(() => {
    let startTime = performance.now();
    while (performance.now() - startTime < 500) {
      // Do nothing for 500 ms to emulate extremely slow code
    }
    return state.todos.filter((todo) => {
      if (todoFilter === "all") {
        return true;
      } else if (todoFilter === "active") {
        return !todo.done;
      } else if (todoFilter === "done") {
        return todo.done;
      }
    });
  }, [state.todos, todoFilter]);

  const filtetedTodos = () => {
    let startTime = performance.now();
    while (performance.now() - startTime < 500) {
      // Do nothing for 500 ms to emulate extremely slow code
    }
    return state.todos.filter((todo) => {
      if (todoFilter === "all") {
        return true;
      } else if (todoFilter === "active") {
        return !todo.done;
      } else if (todoFilter === "done") {
        return todo.done;
      }
    });
  };

  return (
    <>
      <h1>Reducer Page</h1>

      <h2>Add Todos</h2>
      <div className="flex justify-start gap-4">
        <label className="block font-medium text-gray-900">Task</label>
        <input
          className="rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
          type="text"
          value={todo.task}
          onChange={(e) => setTodo({ ...todo, task: e.target.value })}
        />
        <label className="block font-medium text-gray-900">Completed?</label>
        <input
          className="rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
          type="checkbox"
          checked={todo.done}
          onChange={(e) => setTodo({ ...todo, done: e.target.checked })}
        />
      </div>
      <button
        type="button"
        onClick={() => handleAddTodo(todo)}
        className="block mt-4 rounded-sm bg-indigo-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        Add Todo
      </button>
      <button
        type="button"
        onClick={() => restoreState()}
        className="block mt-4 rounded-sm bg-indigo-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        Reset State
      </button>

      <h2>Todos:</h2>
      <div className="flex gap-2 mt-2">
        <button
          onClick={() => setTodoFilter("all")}
          className="rounded-sm bg-indigo-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          All
        </button>
        <button
          onClick={() => setTodoFilter("done")}
          className="rounded-sm bg-indigo-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Completed
        </button>
        <button
          onClick={() => setTodoFilter("active")}
          className="rounded-sm bg-indigo-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Not Completed
        </button>
      </div>
      <ul>
        {filtetedTodosMemo.map(({ id, task, done }) => {
          return (
            <>
              <li key={id}>{`Task ${task} | Done: ${done}`}</li>
              <button
                onClick={() => toggle(id)}
                className="rounded-sm bg-indigo-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Toggle
              </button>
              <button
                onClick={() => deleteTodo(id)}
                className="rounded-sm bg-indigo-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Delete
              </button>
            </>
          );
        })}
      </ul>

      <h4>{`Count:${count}`}</h4>
      <button
        onClick={() => setCount((prev) => prev + 1)}
        className="rounded-sm bg-indigo-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        Increment
      </button>
    </>
  );
};

export default ReducerPage;

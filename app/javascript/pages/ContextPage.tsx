import { useMemo, useState } from "react";
import { twMerge } from "tailwind-merge";
import { useThemeContext } from "../hooks/useThemeContext";
import { useTodoContext } from "../hooks/useTodoContext";

type Todo = {
  id: number;
  task: string;
  done: boolean;
};

const ContextPage = () => {
  const { state, dispatch } = useTodoContext();
  const { theme } = useThemeContext();
  const [todo, setTodo] = useState<Todo>({
    id: Date.now(),
    task: "",
    done: false,
  });
  const [todoFilter, setTodoFilter] = useState<"all" | "done" | "active">(
    "all",
  );

  const addTodo = (todo: Todo) => dispatch({ type: "add", todo: todo });
  const toggle = (id: number) => dispatch({ type: "toggle", id: id });
  const deleteTodo = (id: number) => dispatch({ type: "delete", id: id });
  const restoreState = () => dispatch({ type: "restore" });

  const handleAddTodo = (todo: Todo) => {
    addTodo(todo);

    setTodo({ ...todo, task: "", done: false, id: Date.now() });
  };

  const filtetedTodosMemo = useMemo(() => {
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

  return (
    <>
      <h1>Context Page</h1>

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
        className={twMerge(
          theme === "light" &&
            `block mt-4 rounded-sm bg-indigo-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600`,
          theme === "dark" &&
            `block mt-4 rounded-sm bg-blue-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`,
        )}
      >
        Add Todo
      </button>
      <button
        type="button"
        onClick={() => restoreState()}
        className={twMerge(
          theme === "light" &&
            `block mt-4 rounded-sm bg-indigo-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600`,
          theme === "dark" &&
            `block mt-4 rounded-sm bg-blue-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`,
        )}
      >
        Reset State
      </button>

      <h2>Todos:</h2>
      <div className="flex gap-2 mt-2">
        <button
          onClick={() => setTodoFilter("all")}
          className={twMerge(
            theme === "light" &&
              `block mt-4 rounded-sm bg-indigo-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600`,
            theme === "dark" &&
              `block mt-4 rounded-sm bg-blue-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`,
          )}
        >
          All
        </button>
        <button
          onClick={() => setTodoFilter("done")}
          className={twMerge(
            theme === "light" &&
              `block mt-4 rounded-sm bg-indigo-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600`,
            theme === "dark" &&
              `block mt-4 rounded-sm bg-blue-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`,
          )}
        >
          Completed
        </button>
        <button
          onClick={() => setTodoFilter("active")}
          className={twMerge(
            theme === "light" &&
              `block mt-4 rounded-sm bg-indigo-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600`,
            theme === "dark" &&
              `block mt-4 rounded-sm bg-blue-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`,
          )}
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
                className={twMerge(
                  theme === "light" &&
                    `block mt-4 rounded-sm bg-indigo-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600`,
                  theme === "dark" &&
                    `block mt-4 rounded-sm bg-blue-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`,
                )}
              >
                Toggle
              </button>
              <button
                onClick={() => deleteTodo(id)}
                className={twMerge(
                  theme === "light" &&
                    `block mt-4 rounded-sm bg-indigo-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600`,
                  theme === "dark" &&
                    `block mt-4 rounded-sm bg-blue-600 px-2 py-1 text-xs font-semibold text-white shadow-xs hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`,
                )}
              >
                Delete
              </button>
            </>
          );
        })}
      </ul>
    </>
  );
};

export default ContextPage;

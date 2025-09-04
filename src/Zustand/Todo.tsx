import { useState } from "react";
import { todoStore } from "./Todo-store";

export function Todo() {
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");

  const myTodoStore = todoStore();

  const handleAddTodo = () => {
    if (title.trim() === "") return;
    myTodoStore.addTodo(title);
    setTitle("");
  };

  const handleDeleteTodo = (id: number) => {
    myTodoStore.deleteTodo(id);
  };

  const handleToggleComplete = (id: number) => {
    myTodoStore.markTodoAsComplete(id);
  };

  const handleStartEdit = (id: number, currentTitle: string) => {
    setEditId(id);
    setEditTitle(currentTitle);
  };

  const handleUpdateTodo = () => {
    if (editId !== null) {
      myTodoStore.updateTodo(editId, editTitle);
      setEditId(null);
      setEditTitle("");
    }
  };

  return ( 
    <div>
      <div>
        <h1>Todo List</h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAddTodo();
          }}
        >
          <input
            className="border-2"
            type="text"
            placeholder="Add a new task…"
            value={title}
            onChange={(event) => setTitle(event.currentTarget.value)}
          />
          
          <button className="ml-2" type="submit">
            
            Add
          </button>
        </form>

     
        <ul className="mt-5">
          {myTodoStore.todos.map((todo) => (
            <li className="mb-3" key={todo.id}>
              <label>
                <input
                  type="checkbox"
                  checked={todo.isCompleted}
                  onChange={() => handleToggleComplete(todo.id)}
                />
                {editId === todo.id ? (
                  <input
                    className="ml-2 border"
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.currentTarget.value)}
                  />
                ) : (
                  <span
                    className={todo.isCompleted ? "line-through text-gray-500 ml-2" : "ml-2"}
                  >
                    {todo.title}
                  </span>
                )}
              </label>

              {editId === todo.id ? (
                <button className="ml-3" type="button" onClick={handleUpdateTodo}>
                  Save
                </button>
              ) : (
                <button
                  className="ml-3"
                  type="button"
                  onClick={() => handleStartEdit(todo.id, todo.title)}
                >
                  Edit
                </button>
              )}

              <button
                className="ml-5"
                type="button"
                onClick={() => handleDeleteTodo(todo.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {myTodoStore.todos.length === 0 && (
          <div className="text-red-500">Your todos will appear here.</div>
        )}
      </div>
    </div>
  );
}

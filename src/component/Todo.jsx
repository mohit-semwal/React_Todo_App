import { useEffect, useState } from "react";

function Todo() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    return saved || [];
  });
  const [editIndex, setEditIndex] = useState(null);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Add or Update todo
  const handleSubmit = () => {
    if (todo.trim() === "") return;

    if (editIndex !== null) {
      const updated = [...todos];
      updated[editIndex].text = todo;
      setTodos(updated);
      setEditIndex(null);
    } else {
      setTodos([...todos, { text: todo, complete: false }]);
    }

    setTodo("");
  };

  const editTodo = (index) => {
    setTodo(todos[index].text);
    setEditIndex(index);
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    const updated = [...todos];
    updated[index].complete = !updated[index].complete;
    setTodos(updated);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Todo List</h1>

      {/* Input Section */}
      <div className="flex w-full max-w-md mb-6 gap-2">
        <input
          className="flex-1 p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          type="text"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          placeholder="Write a todo..."
        />
        <button
          className={`px-4 rounded-md text-white ${
            editIndex !== null ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"
          }`}
          onClick={handleSubmit}
        >
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      {/* Todo List */}
      <ul className="w-full max-w-md space-y-2">
        {todos.map((item, index) => (
          <li
            key={index}
            className="flex items-center justify-between bg-white p-3 rounded-md shadow hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={item.complete}
                onChange={() => toggleComplete(index)}
                className="w-5 h-5 accent-blue-600"
              />
              <span
                className={`text-gray-800 ${
                  item.complete ? "line-through text-gray-400" : ""
                }`}
              >
                {item.text}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => editTodo(index)}
                className="px-2 py-1 bg-green-500 text-white rounded-md hover:bg-green-600"
              >
                Edit
              </button>
              <button
                onClick={() => deleteTodo(index)}
                className="px-2 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;

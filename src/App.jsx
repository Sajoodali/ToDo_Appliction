import { useCallback, useState } from "react";
import "./App.css";
import TodoInput from "./components/TodoInput";
import Todo_list from "./components/Todo_list";
import FilterBtn from "./components/FilterBtn";

function App() {
  const [todo, setTodo] = useState("");
  const [Filter, setFilter] = useState("All");
  const [ToDos, setTodos] = useState([
    { id: Date.now(), title: "Learn React", completed: false },
  ]);

  const handleAdd = useCallback(() => {
    const newTodo = [
      ...ToDos,
      {
        id: Date.now(),
        title: todo,
        completed: false,
      },
    ];
    setTodos([...newTodo]);
    setTodo("");
  }, [todo]);

  const handleDelete = useCallback(
    (id) => {
      const filtered = ToDos.filter((todo) => todo.id !== id);
      setTodos([...filtered]);
    },
    [ToDos]
  );

  const handleTOggleTodo = useCallback(
    (id) => {
      const todoarr = [...ToDos];
      const todoIndex = todoarr.findIndex((data) => data.id == id);
      todoarr[todoIndex].completed = !todoarr[todoIndex].completed;
      setTodos([...todoarr]);
    },
    [ToDos]
  );

  const filterTodos = ToDos.filter((data) => {
    if (Filter == "All") {
      return true;
    }
    if (Filter == "Completed" && data.completed) {
      return true;
    }
    if (Filter == "UnCompleted" && !data.completed) {
      return true;
    }
  });

  return (
    <>
      <div className="w-3/4 mx-auto my-5 bg-amber-100 border-2 border-amber-300 rounded-lg">
        <h1 className="text-5xl bg-amber-200 py-3 border-amber-300 font-bold text-center">
          ToDo App
        </h1>
        <TodoInput
          onChange={(e) => setTodo(e.target.value)}
          value={todo}
          onClick={handleAdd}
        />

        <FilterBtn Filter={Filter} setFilter={setFilter} />
        <Todo_list
          toggleTodo={handleTOggleTodo}
          ToDos={filterTodos}
          onDelete={handleDelete}
        />
      </div>
    </>
  );
}

export default App;

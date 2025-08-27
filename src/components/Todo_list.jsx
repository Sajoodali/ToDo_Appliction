const Todo_list = ({ ToDos, onDelete, toggleTodo }) => {
  return (
    <>
      {ToDos.map((ToDo, index) => {
        return (
          <div
            key={ToDo.id}
            className="flex justify-between items-center border-b-2 border-amber-100 px-5 py-3 font-mono text-lg mt-3"
          >
            <h1
              style={{ textDecoration: ToDo.completed && "line-through " }}>
              {ToDo.title}
            </h1>
            <div>
              <button
                onClick={() => {
                  toggleTodo(ToDo.id);
                }}
                className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 mr-2"
              >
                Complete
              </button>
              <button
                onClick={(id) => onDelete(ToDo.id)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                Delete
              </button>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default Todo_list;

const TodoInput = ({ onChange, onClick, value }) => {
  return (
    <div className="flex justify-center mt-5">
      <input
        onChange={onChange}
        value={value}
        className="border-2 border-gray-300 rounded-l-lg px-4 py-2 w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        type="text"
        placeholder="Add a new task..."
      />
      <button
        onClick={onClick}
        disabled={value === ""}
        style={{ backgroundColor: value === "" && "gray" }}
        className="bg-blue-500 text-white px-4 py-2 rounded-r-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Add
      </button>
    </div>
  );
};

export default TodoInput;

const FilterBtn = ({ Filter, setFilter }) => {
  const baseClasses =
    "px-4 py-2 rounded-lg font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500";

  return (
    <div className="flex justify-center gap-4 my-4">
      <button
        onClick={() => setFilter("All")}
        className={`${baseClasses} ${
          Filter === "All"
            ? "bg-amber-600 text-white shadow-md"
            : "bg-amber-200 text-gray-700 hover:bg-amber-300"
        }`}
      >
        All
      </button>

      <button
        onClick={() => setFilter("Completed")}
        className={`${baseClasses} ${
          Filter === "Completed"
            ? "bg-green-600 text-white shadow-md"
            : "bg-green-200 text-gray-700 hover:bg-green-300"
        }`}
      >
        Completed
      </button>

      <button
        onClick={() => setFilter("UnCompleted")}
        className={`${baseClasses} ${
          Filter === "UnCompleted"
            ? "bg-red-600 text-white shadow-md"
            : "bg-red-200 text-gray-700 hover:bg-red-300"
        }`}
      >
        Uncompleted
      </button>
    </div>
  );
};

export default FilterBtn;

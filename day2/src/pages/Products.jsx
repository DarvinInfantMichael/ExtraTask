import { useRef, useState } from "react";

const Products = () => {
  const products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Mobile" },
    { id: 3, name: "Watch" },
  ];

  const [filterSearch, setFilterSearch] = useState(products);

  const inputRef = useRef();

  const HandleSearch = () => {
    const search = inputRef.current.value.toLowerCase();

    const result = products.filter((p) =>
      p.name.toLowerCase().includes(search)
    );

    setFilterSearch(result);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white shadow-lg rounded-lg p-8 w-96">
        <h1 className="text-2xl font-bold text-center mb-6">
          Product Search
        </h1>

        <label className="block mb-2 font-medium">
          Search Product
        </label>

        <input
          type="text"
          ref={inputRef}
          placeholder="Enter Product Name"
          className="w-full border rounded px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={HandleSearch}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Search
        </button>

        <hr className="my-6" />

        <div className="space-y-2">
          {filterSearch.length > 0 ? (
            filterSearch.map((e) => (
              <div
                key={e.id}
                className="border p-3 rounded bg-gray-50"
              >
                {e.name}
              </div>
            ))
          ) : (
            <h2 className="text-center text-red-600 font-semibold">
              No Product Found
            </h2>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
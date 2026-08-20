import { useState } from "react";

const Search = () => {
  const users = [
    { id: 1, name: "Darvin" },
    { id: 2, name: "Infant" },
    { id: 3, name: "Michael" },
  ];

  const [input, setInput] = useState("");
  const [see, setSee] = useState(users);

  const handleChange = (e) => {
    const value = e.target.value;

    setInput(value);

    setSee(
      users.filter((user) =>
        user.name.toLowerCase().includes(value.toLowerCase())
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">

        {/* Heading */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-slate-800">
            Searching Process
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            Search users in real time
          </p>
        </div>

        {/* Search Box */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Enter Search Name
          </label>

          <input
            type="text"
            onChange={handleChange}
            value={input}
            placeholder="Search user..."
            className="
              w-full
              px-4
              py-3
              border
              border-slate-300
              rounded-xl
              outline-none
              transition
              focus:ring-2
              focus:ring-blue-400
              focus:border-blue-400
              placeholder:text-slate-400
            "
          />
        </div>

        {/* Results */}
        <div className="mt-6">
          <h2 className="text-lg font-semibold text-slate-700 mb-3">
            Search Results
          </h2>

          <div className="space-y-3">
            {see.map((user) => (
              <div
                key={user.id}
                className="
                  flex
                  items-center
                  gap-4
                  p-4
                  bg-slate-50
                  border
                  border-slate-200
                  rounded-xl
                  transition
                  hover:bg-blue-50
                  hover:border-blue-300
                "
              >
                {/* ID */}
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-500 text-white font-bold">
                  {user.id}
                </div>

                {/* Name */}
                <div>
                  <p className="text-xs text-slate-400">
                    User Name
                  </p>

                  <h3 className="text-lg font-semibold text-slate-800">
                    {user.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* No Result */}
          {see.length === 0 && (
            <p className="text-center text-slate-500 mt-6">
              No users found 🔍
            </p>
          )}
        </div>

      </div>
    </div>
  );
};

export default Search;
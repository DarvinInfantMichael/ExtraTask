import { useEffect, useState } from "react";
import useDebouncedValue from "./useDebouncedValue";

const Debouncing = ({ API_URL }) => {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const debouncedSearch = useDebouncedValue(search, 500);

  const handleChange = (e) => {
    setSearch(e.target.value);
  };

  useEffect(() => {
    if (!debouncedSearch.trim()) {
      setProducts([]);
      setError("");
      setLoading(false);

      return;
    }

    const controller = new AbortController();

    const getData = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/products/search?q=${debouncedSearch}`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setProducts(data.products);
      } catch (err) {
        if (err.name === "AbortError") {
          return;
        }

        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getData();

    return () => {
      controller.abort();
    };
  }, [API_URL, debouncedSearch]);

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">

      <div className="mx-auto max-w-7xl">

        <div className="mb-10 text-center">

          <h1 className="text-4xl font-bold tracking-tight text-slate-900">
            Product Search
          </h1>

          <p className="mt-3 text-slate-500">
            Search products with a debounced API request.
          </p>

        </div>

        <div className="mx-auto mb-10 max-w-2xl">

          <input
            type="text"
            value={search}
            onChange={handleChange}
            placeholder="Search products..."
            className="w-full rounded-xl border border-slate-300 bg-white px-5 py-4 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />

          {search && (
            <p className="mt-2 text-sm text-slate-500">
              Searching for:{" "}
              <span className="font-medium text-slate-800">
                {debouncedSearch}
              </span>
            </p>
          )}

        </div>

        {loading && (
          <div className="mx-auto mb-8 max-w-2xl rounded-xl border border-blue-200 bg-blue-50 px-5 py-4 text-center font-medium text-blue-700">
            Loading products...
          </div>
        )}

        {error && (
          <div className="mx-auto mb-8 max-w-2xl rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-center font-medium text-red-700">
            {error}
          </div>
        )}

        {!loading &&
          !error &&
          debouncedSearch &&
          products.length === 0 && (
            <div className="mx-auto mb-8 max-w-2xl rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">

              <h2 className="text-xl font-semibold text-slate-800">
                No products found
              </h2>

              <p className="mt-2 text-slate-500">
                Try searching for a different product.
              </p>

            </div>
          )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {products.map((product) => (
            <div
              key={product.id}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              <div className="mb-5 flex items-start justify-between gap-4">

                <h2 className="text-xl font-bold capitalize text-slate-900">
                  {product.title}
                </h2>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  #{product.id}
                </span>

              </div>

              <div className="space-y-3 border-t border-slate-100 pt-5">

                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">
                    Price
                  </span>

                  <span className="font-bold text-blue-600">
                    ${product.price}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">
                    Rating
                  </span>

                  <span className="font-semibold text-slate-800">
                    {product.rating}
                  </span>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
};

export default Debouncing;
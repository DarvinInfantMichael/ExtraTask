import { useEffect, useRef, useState } from "react";

const InfiniteProducts = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loaderRef = useRef(null);

  useEffect(() => {
    const getData = async () => {
      if (loading || !hasMore) return;

      try {
        setLoading(true);

        const response = await fetch(
          `https://dummyjson.com/products?limit=${limit}&skip=${(page - 1) * limit}`
        );

        const data = await response.json();

        setProducts((prev) => [
          ...prev,
          ...data.products,
        ]);

        if (data.products.length < limit) {
          setHasMore(false);
        }
      } catch (err) {
        console.log("Error:", err);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, [page, limit]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          !loading &&
          hasMore
        ) {
          setPage((prev) => prev + 1);
        }
      },
      {
        threshold: 1,
      }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [loading, hasMore]);

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      setPage((prev) => prev + 1);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">

      <div className="mx-auto max-w-6xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Products List
          </h1>

          <p className="mt-2 text-slate-500">
            Browse products by loading more items.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {products.map((product) => (
            <div
              key={product.id}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h2 className="mb-4 text-xl font-semibold text-slate-900">
                {product.title}
              </h2>

              <div className="space-y-2 text-sm text-slate-600">

                <p>
                  <span className="font-semibold text-slate-900">
                    ID:
                  </span>{" "}
                  {product.id}
                </p>

                <p>
                  <span className="font-semibold text-slate-900">
                    Price:
                  </span>{" "}
                  ${product.price}
                </p>

                <p>
                  <span className="font-semibold text-slate-900">
                    Rating:
                  </span>{" "}
                  {product.rating}
                </p>

              </div>
            </div>
          ))}

        </div>

        <div className="mt-10 flex flex-col items-center gap-4">

          {loading && (
            <div className="rounded-lg border border-blue-200 bg-blue-50 px-6 py-3 text-blue-700">
              Loading more products...
            </div>
          )}

          {hasMore && !loading && (
            <button
              onClick={handleLoadMore}
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-95"
            >
              Load More
            </button>
          )}

          {!hasMore && (
            <p className="rounded-lg border border-slate-200 bg-white px-6 py-3 text-slate-500">
              No more products available.
            </p>
          )}

          <div
            ref={loaderRef}
            className="h-5 w-full"
          />

        </div>

      </div>

    </div>
  );
};

export default InfiniteProducts;
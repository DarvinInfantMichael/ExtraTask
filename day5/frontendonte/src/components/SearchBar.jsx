const filteredProducts = products.filter((product) =>
  product.title.toLowerCase().includes(search.toLowerCase())
);
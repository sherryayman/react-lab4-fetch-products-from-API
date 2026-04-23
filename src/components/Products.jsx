import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import Category from "./Category";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");

  // fetch data
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data.products);

        const unique = ["all", ...new Set(data.products.map(p => p.category))];
        setCategories(unique);
      });
  }, []);

  // filter
  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter(p => p.category === selectedCategory);

  return (
    <div className="container mt-4">
      <h2 className="text-center text-danger mb-4 fw-bold">Welcome To Our Store</h2>

      <Category
        categories={categories}
        selected={selectedCategory}
        onChange={setSelectedCategory}
      />

      <div className="row align-items-stretch">
        {filteredProducts.map(product => (
          <div className="col-md-4 mb-4" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
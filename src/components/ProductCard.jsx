import { useState } from "react";

export default function ProductCard({ product }) {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="card shadow-sm">
      <img
        src={product.thumbnail}
        className="w-50 mx-auto"
        alt={product.title}
      />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-danger fw-bold fs-2">{product.title}</h5>

        <p className="card-text">
          {showMore
            ? product.description 
            : product.description.slice(0, 60) + "..."}
        </p>
        {showMore && (
          <div className="mb-2">
            <p><span className="text-danger fw-bold fs-6 ">Price:</span> ${product.price}</p>
            <p><span className="text-danger fw-bold fs-6">Rating:</span> {product.rating}</p>
            <p><span className="text-danger fw-bold fs-6">Stock:</span> {product.stock}</p>
          </div>
        )}

        <button
          className="btn btn-danger mt-auto"
          onClick={() => setShowMore(!showMore)}
        >
          {showMore ? "Show Less" : "Show More"}
        </button>
      </div>
    </div>
  );
}
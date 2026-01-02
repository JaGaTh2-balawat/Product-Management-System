export default function ProductCard({ products, onEdit }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((p) => (
        <div
          key={p.id}
          className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-transform duration-300 hover:-translate-y-1 flex flex-col overflow-hidden"
        >
          {/* IMAGE SECTION */}
          <div className="h-48 bg-gray-50 flex items-center justify-center p-4">
            <img
              src={p.image}
              alt={p.name}
              className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* CONTENT SECTION */}
          <div className="p-5 flex flex-col flex-1">
            {/* Title */}
            <h3 className="text-lg font-semibold text-gray-800">
              {p.name}
            </h3>

            {/* Price */}
            <p className="text-2xl font-bold text-indigo-600 mt-1">
              ₹{p.price}
            </p>

            {/* Category */}
            <div className="flex justify-between items-center mt-3">
              <span className="text-sm text-gray-500">Category</span>
              <span className="px-3 py-1 text-xs rounded-full bg-indigo-100 text-indigo-700 font-medium">
                {p.category}
              </span>
            </div>

            {/* Stock */}
            <div className="flex justify-between items-center mt-2">
              <span className="text-sm text-gray-500">Stock</span>
              <span
                className={`px-3 py-1 text-xs rounded-full font-medium ${
                  p.stock > 10
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {p.stock} units
              </span>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 mt-3 flex-1">
              {p.description}
            </p>

            {/* Action Button */}
            <button
              onClick={() => onEdit(p)}
              className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-xl font-semibold hover:bg-indigo-700 transition"
            >
              Edit Product
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

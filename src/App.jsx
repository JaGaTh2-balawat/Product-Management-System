import { useState } from "react";
import initialProducts from "./data/initialProducts";
import ProductTable from "./components/ProductTable";
import ProductCard from "./components/ProductCard";
import ProductForm from "./components/ProductForm";
import SearchBar from "./components/SearchBar";
import Pagination from "./components/Pagination";
import ViewToggle from "./components/ViewToggle";
import useDebounce from "./hooks/useDebounce";

export default function App() {
  const [products, setProducts] = useState(initialProducts);
  const [view, setView] = useState("table");
  const [search, setSearch] = useState("");
  const [editProduct, setEditProduct] = useState(null);
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(search, 500);

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const handleSave = product => {
    if (product.id) {
      setProducts(products.map(p => p.id === product.id ? product : p));
    } else {
      setProducts([...products, { ...product, id: Date.now() }]);
    }
    setEditProduct(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-10">
      
      {/* Header */}
      <div className="text-center text-white mb-10">
        <h1 className="text-4xl font-bold">Product Management Dashboard</h1>
        <p className="opacity-80 mt-2">
          Manage products efficiently with a modern UI
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-2xl p-8 space-y-8">

        {/* Top Controls */}
        <div className="flex flex-col md:flex-row gap-4 justify-between">
          <SearchBar search={search} setSearch={setSearch} />
          <ViewToggle view={view} setView={setView} />
        </div>

        {/* Form Section */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-gray-700">
            {editProduct ? "Edit Product" : "Add New Product"}
          </h2>
          <ProductForm onSave={handleSave} editProduct={editProduct} />
        </div>

        {/* Data Section */}
        <div>
          {view === "table" ? (
            <ProductTable products={filtered} onEdit={setEditProduct} />
          ) : (
            <ProductCard products={filtered} onEdit={setEditProduct} />
          )}
        </div>

        {/* Pagination */}
        <Pagination
          total={filtered.length}
          page={page}
          setPage={setPage}
          limit={5}
        />
      </div>
    </div>
  );
}

// src/pages/SearchPage.tsx
// Gözleg netijeleri sahypasy

import { useSearchParams } from "react-router-dom"
import { useMemo, useState } from "react"
import { searchProducts, categories, allProducts, type Product } from "../data/products"
import ProductCard from "../components/ProductCard"

type SortType = "default" | "price_asc" | "price_desc" | "new"

function SearchPage() {
  const [searchParams] = useSearchParams()
  const keyword = searchParams.get("q") || ""
  const [selectedCategory, setSelectedCategory] = useState<string>("Hemmesi")
  const [sort, setSort] = useState<SortType>("default")

  // Netijeler - gözleg ýa-da ähli harytlar
  const baseResults = useMemo<Product[]>(() => {
    if (keyword.trim()) return searchProducts(keyword)
    return allProducts
  }, [keyword])

  // Kategoriýa süzmek
  const filtered = useMemo(() => {
    if (selectedCategory === "Hemmesi") return baseResults
    return baseResults.filter((p) => p.category === selectedCategory)
  }, [baseResults, selectedCategory])

  // Tertiplemek
  const sorted = useMemo(() => {
    const copy = [...filtered]
    if (sort === "price_asc") return copy.sort((a, b) => a.price - b.price)
    if (sort === "price_desc") return copy.sort((a, b) => b.price - a.price)
    if (sort === "new") return copy.filter((p) => p.isNew).concat(copy.filter((p) => !p.isNew))
    return copy
  }, [filtered, sort])

  return (
    <div className="container mx-auto mt-6 px-4 mb-12">
      {/* Başlyk */}
      <div className="mb-6">
        {keyword ? (
          <h1 className="text-2xl font-bold text-gray-800">
            «<span className="text-[#be2617]">{keyword}</span>» üçin netijeleri
            <span className="ml-2 text-base font-normal text-gray-500">({sorted.length} haryt)</span>
          </h1>
        ) : (
          <h1 className="text-2xl font-bold text-gray-800">
            Ähli harytlar
            <span className="ml-2 text-base font-normal text-gray-500">({sorted.length} haryt)</span>
          </h1>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* ===== ÇEP — FILTERLER ===== */}
        <aside className="lg:w-56 shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sticky top-4">
            <h3 className="font-bold text-gray-700 mb-3 border-b pb-2">Kategoriýa</h3>
            <ul className="flex flex-col gap-1">
              {["Hemmesi", ...categories].map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => setSelectedCategory(cat)}
                    className={
                      "w-full text-left text-sm px-3 py-2 rounded-lg transition-colors " +
                      (selectedCategory === cat
                        ? "bg-[#be2617] text-white font-semibold"
                        : "hover:bg-gray-100 text-gray-600")
                    }
                  >
                    {cat}
                    <span className="float-right text-xs opacity-60">
                      {cat === "Hemmesi"
                        ? baseResults.length
                        : baseResults.filter((p) => p.category === cat).length}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* ===== SAG — NETIJELERI ===== */}
        <div className="flex-1">
          {/* Tertip */}
          <div className="flex items-center justify-between mb-4 bg-white rounded-xl border border-gray-200 px-4 py-3 shadow-sm">
            <span className="text-sm text-gray-500">{sorted.length} haryt tapyldy</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortType)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 outline-none focus:border-[#be2617]"
            >
              <option value="default">Tertiplemek</option>
              <option value="price_asc">Baha: Arzan → Gymmat</option>
              <option value="price_desc">Baha: Gymmat → Arzan</option>
              <option value="new">Täzeler ilki</option>
            </select>
          </div>

          {/* Harytlar */}
          {sorted.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {sorted.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  oldPrice={product.oldPrice}
                  image={product.image}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-gray-400">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-xl font-semibold">Haryt tapylmady</p>
              <p className="text-sm mt-2">Başga söz bilen gözläň</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SearchPage

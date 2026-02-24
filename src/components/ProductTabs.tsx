// src/components/ProductTabs.tsx
// 60 haryt + kategoriýa tablar

import { useState } from "react"
import ProductCard from "./ProductCard"
import { allProducts, categories } from "../data/products"

const TAB_LABELS: Record<string, string> = {
  Telefonlar: "📱 Telefonlar",
  Noutbuklar: "💻 Noutbuklar",
  Monitorlar: "🖥️ Monitorlar",
  Syçanlar: "🖱️ Syçanlar",
  Klawiaturalar: "⌨️ Klawiaturalar",
  Gulaklyklar: "🎧 Gulaklyklar",
  Planşetler: "📲 Planşetler",
  Konsol: "🎮 Konsol",
}

const TABS = ["Ählisi", "Täzeler", "Arzanladyş", ...categories]

function ProductTabs() {
  const [activeTab, setActiveTab] = useState("Ählisi")
  const [showAll, setShowAll] = useState(false)

  const getProducts = () => {
    let list = allProducts
    if (activeTab === "Täzeler") list = allProducts.filter((p) => p.isNew)
    else if (activeTab === "Arzanladyş") list = allProducts.filter((p) => p.discount)
    else if (activeTab !== "Ählisi") list = allProducts.filter((p) => p.category === activeTab)
    return list
  }

  const products = getProducts()
  const displayed = showAll ? products : products.slice(0, 8)

  return (
    <div className="w-full">
      {/* TAB DÜWMELERI - gorizontal scroll */}
      <div className="flex gap-1 overflow-x-auto pb-2 mb-6 scrollbar-hide">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => { setActiveTab(tab); setShowAll(false) }}
            className="whitespace-nowrap shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all"
            style={{
              background: activeTab === tab ? "#be2617" : "#f3f4f6",
              color: activeTab === tab ? "white" : "#555",
              border: "none",
            }}
          >
            {TAB_LABELS[tab] ?? tab}
            <span
              className="ml-1 text-xs opacity-70"
              style={{ color: activeTab === tab ? "rgba(255,255,255,0.8)" : "#999" }}
            >
              ({tab === "Ählisi"
                ? allProducts.length
                : tab === "Täzeler"
                ? allProducts.filter((p) => p.isNew).length
                : tab === "Arzanladyş"
                ? allProducts.filter((p) => p.discount).length
                : allProducts.filter((p) => p.category === tab).length})
            </span>
          </button>
        ))}
      </div>

      {/* HARYTLAR GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {displayed.map((product) => (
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

      {/* KÖP GÖR DÜWMESI */}
      {products.length > 8 && (
        <div className="text-center mt-8">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-8 py-3 bg-[#be2617] text-white font-bold rounded-xl hover:opacity-80 transition-all shadow-md"
          >
            {showAll ? "Az görkez ↑" : `Ählisini gör (${products.length} haryt) →`}
          </button>
        </div>
      )}
    </div>
  )
}

export default ProductTabs

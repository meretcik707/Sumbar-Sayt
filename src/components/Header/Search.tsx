// src/components/Header/Search.tsx
// Gözleg - real-time dropdown bilen

import { useState, useRef, useEffect } from "react"
import { useTranslation } from "react-i18next"
import { CiSearch } from "react-icons/ci"
import { IoMdClose } from "react-icons/io"
import { useNavigate } from "react-router-dom"
import { searchProducts, type Product } from "../../data/products"

function Search() {
  const [keyword, setKeyword] = useState("")
  const [results, setResults] = useState<Product[]>([])
  const [showDropdown, setShowDropdown] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const navigate = useNavigate()
  const { t } = useTranslation()
  const wrapperRef = useRef<HTMLDivElement>(null)

  // Keyword üýtgände gözleg
  useEffect(() => {
    if (keyword.trim().length > 0) {
      const found = searchProducts(keyword)
      setResults(found.slice(0, 8)) // iň köp 8 netije görkezilýär
      setShowDropdown(true)
      setActiveIndex(-1)
    } else {
      setResults([])
      setShowDropdown(false)
    }
  }, [keyword])

  // Daşyna baslanda ýapylsyn
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setShowDropdown(false)
      }
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  // Gözleg sahypasyna git
  const handleSearch = (kw?: string) => {
    const q = (kw ?? keyword).trim()
    if (q) {
      navigate(`/search?q=${encodeURIComponent(q)}`)
      setShowDropdown(false)
      setKeyword(q)
    }
  }

  // Harydyň öz sahypasyna git
  const handleSelect = (product: Product) => {
    navigate(`/product/${product.id}`)
    setKeyword(product.name)
    setShowDropdown(false)
  }

  // Klaviatura bilen nawigasiýa
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showDropdown) return
    if (e.key === "ArrowDown") {
      setActiveIndex((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === "ArrowUp") {
      setActiveIndex((i) => Math.max(i - 1, -1))
    } else if (e.key === "Enter") {
      if (activeIndex >= 0 && results[activeIndex]) {
        handleSelect(results[activeIndex])
      } else {
        handleSearch()
      }
    } else if (e.key === "Escape") {
      setShowDropdown(false)
    }
  }

  const clearInput = () => {
    setKeyword("")
    setResults([])
    setShowDropdown(false)
  }

  return (
    <div ref={wrapperRef} style={{ position: "relative", width: "100%" }}>
      {/* Giriş bölümi */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          backgroundColor: "#f8f9fa",
          borderRadius: showDropdown && results.length > 0 ? "10px 10px 0 0" : "10px",
          height: "40px",
          width: "90%",
          overflow: "visible",
          border: "1px solid #ddd",
          position: "relative",
          zIndex: 51,
        }}
      >
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => keyword.trim() && setShowDropdown(true)}
          type="text"
          placeholder={t("search")}
          style={{
            flexGrow: 1,
            border: "none",
            background: "transparent",
            outline: "none",
            padding: "0 15px 0 20px",
            fontSize: "16px",
            height: "100%",
            color: "#333",
          }}
        />

        {/* Pozmak düwmesi */}
        {keyword && (
          <button
            onClick={clearInput}
            style={{
              border: "none",
              background: "transparent",
              color: "#888",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              padding: "0 8px",
            }}
          >
            <IoMdClose size={20} />
          </button>
        )}

        {/* Gözleg düwmesi */}
        <button
          onClick={() => handleSearch()}
          style={{
            border: "none",
            background: "#be2617",
            color: "white",
            width: "45px",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            borderRadius: "0 10px 10px 0",
            flexShrink: 0,
          }}
        >
          <CiSearch size={24} strokeWidth={1} />
        </button>
      </div>

      {/* DROPDOWN NETIJELERI */}
      {showDropdown && results.length > 0 && (
        <div
          style={{
            position: "absolute",
            top: "40px",
            left: 0,
            width: "90%",
            backgroundColor: "white",
            border: "1px solid #ddd",
            borderTop: "none",
            borderRadius: "0 0 10px 10px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
            zIndex: 9999,
            overflow: "hidden",
          }}
        >
          {results.map((product, index) => (
            <div
              key={product.id}
              onClick={() => handleSelect(product)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "10px 16px",
                cursor: "pointer",
                backgroundColor: activeIndex === index ? "#fff5f5" : "white",
                borderBottom: index < results.length - 1 ? "1px solid #f0f0f0" : "none",
                transition: "background 0.15s",
              }}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(-1)}
            >
              {/* Surat */}
              <img
                src={product.image}
                alt={product.name}
                style={{ width: "36px", height: "36px", objectFit: "contain", flexShrink: 0 }}
              />

              {/* Ady + kategoriýa */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: "14px", fontWeight: 600, color: "#222", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {/* Gözleg sözüni belläp görkezmek */}
                  {highlightMatch(product.name, keyword)}
                </div>
                <div style={{ fontSize: "11px", color: "#999", marginTop: "2px" }}>
                  {product.category}
                </div>
              </div>

              {/* Baha */}
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "#be2617" }}>
                  {product.price.toLocaleString()} TMT
                </div>
                {product.oldPrice && (
                  <div style={{ fontSize: "11px", color: "#aaa", textDecoration: "line-through" }}>
                    {product.oldPrice.toLocaleString()} TMT
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Ähli netijeleri gör */}
          <div
            onClick={() => handleSearch()}
            style={{
              padding: "10px 16px",
              textAlign: "center",
              fontSize: "13px",
              color: "#be2617",
              fontWeight: 600,
              cursor: "pointer",
              backgroundColor: "#fff5f5",
              borderTop: "1px solid #f0f0f0",
            }}
          >
            «{keyword}» üçin ähli netijeleri gör →
          </div>
        </div>
      )}

      {/* Netije tapylmady */}
      {showDropdown && keyword.trim().length > 0 && results.length === 0 && (
        <div
          style={{
            position: "absolute",
            top: "40px",
            left: 0,
            width: "90%",
            backgroundColor: "white",
            border: "1px solid #ddd",
            borderTop: "none",
            borderRadius: "0 0 10px 10px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
            zIndex: 9999,
            padding: "20px",
            textAlign: "center",
            color: "#999",
            fontSize: "14px",
          }}
        >
          😕 «{keyword}» üçin haryt tapylmady
        </div>
      )}
    </div>
  )
}

// Gözleg sözüni sarymtyl reňk bilen bellemek
function highlightMatch(text: string, keyword: string) {
  if (!keyword.trim()) return <span>{text}</span>
  const regex = new RegExp(`(${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
  const parts = text.split(regex)
  return (
    <span>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark key={i} style={{ background: "#fff0b3", padding: 0, borderRadius: "2px" }}>
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  )
}

export default Search

export interface Product {
  id: number
  name: string
  price: number
  oldPrice?: number
  image: string
  category: string
  isNew?: boolean
  discount?: number
}

export const allProducts: Product[] = [
  // ===== TELEFONLAR (10) =====
  { id: 1, name: "iPhone 15 Pro Max 256GB", price: 24000, oldPrice: 26000, image: "/src/assets/images/products/pl1.png", category: "Telefonlar", isNew: true, discount: 8 },
  { id: 2, name: "Samsung Galaxy S24 Ultra 512GB", price: 22500, image: "/src/assets/images/products/pl1.png", category: "Telefonlar", isNew: true },
  { id: 3, name: "Xiaomi 14 Pro 256GB", price: 12500, oldPrice: 14000, image: "/src/assets/images/products/pl1.png", category: "Telefonlar", discount: 10 },
  { id: 4, name: "Samsung Galaxy A55 128GB", price: 6800, image: "/src/assets/images/products/pl1.png", category: "Telefonlar", isNew: true },
  { id: 5, name: "iPhone 14 128GB", price: 16500, oldPrice: 18000, image: "/src/assets/images/products/pl1.png", category: "Telefonlar", discount: 8 },
  { id: 6, name: "Xiaomi Redmi Note 13 Pro", price: 5200, image: "/src/assets/images/products/pl1.png", category: "Telefonlar", isNew: true },
  { id: 7, name: "Samsung Galaxy S23 FE", price: 9500, oldPrice: 11000, image: "/src/assets/images/products/pl1.png", category: "Telefonlar", discount: 13 },
  { id: 8, name: "OnePlus 12 256GB", price: 14000, image: "/src/assets/images/products/pl1.png", category: "Telefonlar" },
  { id: 9, name: "Realme GT 5 Pro", price: 8900, oldPrice: 9500, image: "/src/assets/images/products/pl1.png", category: "Telefonlar", discount: 6 },
  { id: 10, name: "Huawei Pura 70 Pro", price: 18000, image: "/src/assets/images/products/pl1.png", category: "Telefonlar", isNew: true },

  // ===== NOUTBUKLAR (10) =====
  { id: 11, name: "ASUS ROG Strix G16 RTX 4070", price: 38000, oldPrice: 42000, image: "/src/assets/images/products/p1.png", category: "Noutbuklar", discount: 9 },
  { id: 12, name: "MacBook Pro 14\" M3 Pro", price: 52000, image: "/src/assets/images/products/p2.png", category: "Noutbuklar", isNew: true },
  { id: 13, name: "Lenovo ThinkPad X1 Carbon", price: 28000, oldPrice: 31000, image: "/src/assets/images/products/p3.png", category: "Noutbuklar", discount: 10 },
  { id: 14, name: "Dell XPS 15 OLED", price: 34000, image: "/src/assets/images/products/p1.png", category: "Noutbuklar" },
  { id: 15, name: "HP Spectre x360 14", price: 26500, oldPrice: 29000, image: "/src/assets/images/products/p2.png", category: "Noutbuklar", discount: 8 },
  { id: 16, name: "Acer Predator Helios 16", price: 32000, image: "/src/assets/images/products/p3.png", category: "Noutbuklar", isNew: true },
  { id: 17, name: "MSI Titan GT77 HX", price: 48000, oldPrice: 52000, image: "/src/assets/images/products/p1.png", category: "Noutbuklar", discount: 7 },
  { id: 18, name: "Samsung Galaxy Book4 Pro", price: 29000, image: "/src/assets/images/products/p2.png", category: "Noutbuklar", isNew: true },
  { id: 19, name: "Lenovo Legion Pro 5i Gen 9", price: 35000, oldPrice: 38000, image: "/src/assets/images/products/p1.png", category: "Noutbuklar", discount: 8 },
  { id: 20, name: "ASUS ZenBook 14 OLED", price: 19500, image: "/src/assets/images/products/p3.png", category: "Noutbuklar" },

  // ===== MONITORLAR (8) =====
  { id: 21, name: "ASUS ROG Swift OLED PG27AQDM 27\"", price: 18500, oldPrice: 20000, image: "/src/assets/images/products/p1.png", category: "Monitorlar", discount: 7 },
  { id: 22, name: "Samsung Odyssey G7 32\" 240Hz", price: 12000, image: "/src/assets/images/products/p2.png", category: "Monitorlar", isNew: true },
  { id: 23, name: "LG UltraGear 27GR95QE OLED", price: 15500, oldPrice: 17000, image: "/src/assets/images/products/p1.png", category: "Monitorlar", discount: 9 },
  { id: 24, name: "Dell U2723D 27\" 4K IPS", price: 9800, image: "/src/assets/images/products/p2.png", category: "Monitorlar" },
  { id: 25, name: "BenQ EX2780Q 27\" 144Hz", price: 7500, oldPrice: 8500, image: "/src/assets/images/products/p1.png", category: "Monitorlar", discount: 11 },
  { id: 26, name: "AOC CU34G2X 34\" Ultrawide", price: 8900, image: "/src/assets/images/products/p2.png", category: "Monitorlar", isNew: true },
  { id: 27, name: "MSI MAG274QRF-QD 27\" 165Hz", price: 6800, image: "/src/assets/images/products/p1.png", category: "Monitorlar" },
  { id: 28, name: "Gigabyte M27Q 27\" 170Hz", price: 5500, oldPrice: 6200, image: "/src/assets/images/products/p2.png", category: "Monitorlar", discount: 11 },

  // ===== AKSESUARLAR - Syçan (8) =====
  { id: 29, name: "Logitech G Pro X Superlight 2", price: 3500, image: "/src/assets/images/products/p2.png", category: "Syçanlar", isNew: true },
  { id: 30, name: "Razer DeathAdder V3 Pro", price: 3200, oldPrice: 3800, image: "/src/assets/images/products/p3.png", category: "Syçanlar", discount: 15 },
  { id: 31, name: "SteelSeries Aerox 5 Wireless", price: 2800, image: "/src/assets/images/products/p2.png", category: "Syçanlar" },
  { id: 32, name: "Logitech MX Master 3S", price: 2500, oldPrice: 2900, image: "/src/assets/images/products/p3.png", category: "Syçanlar", discount: 13 },
  { id: 33, name: "Corsair M75 Wireless", price: 2200, image: "/src/assets/images/products/p2.png", category: "Syçanlar", isNew: true },
  { id: 34, name: "ASUS ROG Harpe Ace Wireless", price: 3000, image: "/src/assets/images/products/p3.png", category: "Syçanlar" },
  { id: 35, name: "Razer Basilisk V3 X HyperSpeed", price: 1800, oldPrice: 2100, image: "/src/assets/images/products/p2.png", category: "Syçanlar", discount: 14 },
  { id: 36, name: "Glorious Model O 2 Wireless", price: 2400, image: "/src/assets/images/products/p3.png", category: "Syçanlar", isNew: true },

  // ===== KLAWIATURALAR (6) =====
  { id: 37, name: "Razer BlackWidow V4 Pro Wireless", price: 4800, oldPrice: 5500, image: "/src/assets/images/products/p3.png", category: "Klawiaturalar", discount: 12 },
  { id: 38, name: "Logitech G915 TKL Lightspeed", price: 4200, image: "/src/assets/images/products/p4.png", category: "Klawiaturalar" },
  { id: 39, name: "Corsair K100 Air Wireless", price: 5500, image: "/src/assets/images/products/p3.png", category: "Klawiaturalar", isNew: true },
  { id: 40, name: "SteelSeries Apex Pro TKL Wireless", price: 5000, oldPrice: 5800, image: "/src/assets/images/products/p4.png", category: "Klawiaturalar", discount: 13 },
  { id: 41, name: "ASUS ROG Falchion Ace HFX", price: 3800, image: "/src/assets/images/products/p3.png", category: "Klawiaturalar", isNew: true },
  { id: 42, name: "Keychron Q6 Pro Wireless", price: 3200, oldPrice: 3600, image: "/src/assets/images/products/p4.png", category: "Klawiaturalar", discount: 11 },

  // ===== GULAKLYKLAR (6) =====
  { id: 43, name: "Sony WH-1000XM5 Noise Cancelling", price: 4500, oldPrice: 5200, image: "/src/assets/images/products/p4.png", category: "Gulaklyklar", discount: 13 },
  { id: 44, name: "SteelSeries Arctis Nova Pro Wireless", price: 7800, image: "/src/assets/images/products/p7.png", category: "Gulaklyklar" },
  { id: 45, name: "AirPods Pro 2nd Generation", price: 4200, image: "/src/assets/images/products/p7.png", category: "Gulaklyklar", isNew: true },
  { id: 46, name: "Razer BlackShark V2 Pro 2023", price: 3600, oldPrice: 4000, image: "/src/assets/images/products/p4.png", category: "Gulaklyklar", discount: 10 },
  { id: 47, name: "Logitech G Pro X 2 Lightspeed", price: 4800, image: "/src/assets/images/products/p7.png", category: "Gulaklyklar", isNew: true },
  { id: 48, name: "Samsung Galaxy Buds3 Pro", price: 3200, oldPrice: 3700, image: "/src/assets/images/products/p4.png", category: "Gulaklyklar", discount: 13 },

  // ===== PLANŞETLER (6) =====
  { id: 49, name: "iPad Pro 13\" M4 Wi-Fi 256GB", price: 32000, image: "/src/assets/images/products/p6.png", category: "Planşetler", isNew: true },
  { id: 50, name: "Samsung Galaxy Tab S9 Ultra", price: 26000, oldPrice: 29000, image: "/src/assets/images/products/p6.png", category: "Planşetler", discount: 10 },
  { id: 51, name: "iPad Air 11\" M2 256GB", price: 18500, image: "/src/assets/images/products/p6.png", category: "Planşetler", isNew: true },
  { id: 52, name: "Xiaomi Pad 6 Pro 256GB", price: 8500, oldPrice: 9500, image: "/src/assets/images/products/p6.png", category: "Planşetler", discount: 10 },
  { id: 53, name: "Lenovo Tab P12 Pro", price: 11000, image: "/src/assets/images/products/p6.png", category: "Planşetler" },
  { id: 54, name: "Samsung Galaxy Tab A9+ 5G", price: 6800, oldPrice: 7500, image: "/src/assets/images/products/p6.png", category: "Planşetler", discount: 9 },

  // ===== OÝUN KONSOLLARY (6) =====
  { id: 55, name: "PlayStation 5 Slim Disc Edition", price: 11500, oldPrice: 13000, image: "/src/assets/images/products/p6.png", category: "Konsol", discount: 11 },
  { id: 56, name: "Xbox Series X 1TB", price: 10500, image: "/src/assets/images/products/p6.png", category: "Konsol" },
  { id: 57, name: "Nintendo Switch OLED", price: 6500, oldPrice: 7200, image: "/src/assets/images/products/p6.png", category: "Konsol", discount: 9 },
  { id: 58, name: "PlayStation 5 DualSense Controller", price: 2800, image: "/src/assets/images/products/p6.png", category: "Konsol", isNew: true },
  { id: 59, name: "Xbox Series S 512GB", price: 7200, oldPrice: 8000, image: "/src/assets/images/products/p6.png", category: "Konsol", discount: 10 },
  { id: 60, name: "Steam Deck OLED 512GB", price: 13500, image: "/src/assets/images/products/p6.png", category: "Konsol", isNew: true },
]

// Gözleg funksiýasy
export const searchProducts = (keyword: string): Product[] => {
  if (!keyword.trim()) return []
  const lower = keyword.toLowerCase()
  return allProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(lower) ||
      p.category.toLowerCase().includes(lower)
  )
}

// Kategoriýa boýunça süzmek
export const getByCategory = (category: string): Product[] =>
  allProducts.filter((p) => p.category === category)

// Kategoriýalar sanawy
export const categories = [...new Set(allProducts.map((p) => p.category))]

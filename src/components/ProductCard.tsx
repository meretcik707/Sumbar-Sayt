// src/components/ProductCard.tsx
// Zustand bilen sebede goşmak

import { FaRegHeart, FaShoppingCart } from 'react-icons/fa'
import { useStore } from '../store/useStore'
import { useTranslation } from 'react-i18next'

interface ProductProps {
  id: number
  image: string
  name: string
  price: number
  oldPrice?: number
}

function ProductCard({ id, image, name, price, oldPrice }: ProductProps) {
  const addToCart = useStore((s) => s.addToCart)
  const { t } = useTranslation()

  const handleAddToCart = () => {
    addToCart({ id, name, price, image })
  }

  return (
    <div className="group bg-white relative border border-gray-300 hover:border-black transition-all duration-300 rounded-lg overflow-hidden">
      
      {/* Surat */}
      <div className="h-64 w-full overflow-hidden p-4 relative">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
        />

        {/* Wish list düwmesi */}
        <div className="absolute top-4 right-[-50px] group-hover:right-4 transition-all duration-300 flex flex-col gap-2">
          <button className="bg-white p-2 rounded-full shadow-md hover:bg-[#be2617] hover:text-white transition-colors">
            <FaRegHeart size={18} />
          </button>
        </div>
      </div>

      {/* Maglumaty */}
      <div className="p-4 border-t border-gray-100">
        <h3 className="text-sm font-semibold text-gray-800 h-10 line-clamp-2 mb-2">{name}</h3>

        <div className="flex items-end gap-2 mb-4">
          <span className="text-lg font-bold text-[#be2617]">{price} TMT</span>
          {oldPrice && (
            <span className="text-sm text-gray-400 line-through mb-1">{oldPrice} TMT</span>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          className="w-full py-2 bg-black text-white font-bold flex items-center justify-center gap-2 hover:bg-[#be2617] transition-all rounded"
        >
          <FaShoppingCart size={16} />
          {t('add_to_cart')}
        </button>
      </div>
    </div>
  )
}

export default ProductCard

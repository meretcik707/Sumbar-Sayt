// src/pages/CartPage.tsx
// Sebet sahypasy - Zustand bilen

import { useStore } from '../store/useStore'
import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

function CartPage() {
  const { cartItems, removeFromCart, increaseQty, decreaseQty, clearCart, cartTotal } = useStore()
  const navigate = useNavigate()

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto mt-20 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold text-gray-600 mb-4">Sebediniz boş</h2>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3 bg-[#be2617] text-white font-bold rounded-lg hover:opacity-80 transition"
        >
          Haryt saýla
        </button>
      </div>
    )
  }

  return (
    <div className="container mx-auto mt-8 px-4">
      <h1 className="text-2xl font-bold mb-6">Sebedim</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Harytlar sanawy */}
        <div className="flex-1 flex flex-col gap-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center gap-4"
            >
              <img src={item.image} alt={item.name} className="w-20 h-20 object-contain" />

              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 line-clamp-1">{item.name}</h3>
                <p className="text-[#be2617] font-bold mt-1">{item.price} TMT</p>
              </div>

              {/* Mukdar */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => decreaseQty(item.id)}
                  className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition"
                >
                  <FaMinus size={12} />
                </button>
                <span className="w-8 text-center font-bold">{item.quantity}</span>
                <button
                  onClick={() => increaseQty(item.id)}
                  className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition"
                >
                  <FaPlus size={12} />
                </button>
              </div>

              {/* Jemi baha */}
              <div className="text-right min-w-[80px]">
                <p className="font-bold text-gray-800">{item.price * item.quantity} TMT</p>
              </div>

              {/* Pozmak */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-gray-400 hover:text-red-500 transition ml-2"
              >
                <FaTrash size={16} />
              </button>
            </div>
          ))}

          {/* Sebedi arassala */}
          <button
            onClick={clearCart}
            className="self-start text-sm text-gray-500 underline hover:text-red-500"
          >
            Sebedi arassala
          </button>
        </div>

        {/* Jemi */}
        <div className="lg:w-72">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-4">
            <h2 className="text-lg font-bold mb-4">Jemi</h2>

            <div className="flex justify-between mb-2 text-gray-600">
              <span>Harytlar ({cartItems.reduce((s, i) => s + i.quantity, 0)} sany)</span>
              <span>{cartTotal()} TMT</span>
            </div>

            <div className="border-t border-gray-200 my-3" />

            <div className="flex justify-between font-bold text-lg">
              <span>Jemi:</span>
              <span className="text-[#be2617]">{cartTotal()} TMT</span>
            </div>

            <button className="w-full mt-6 py-3 bg-[#be2617] text-white font-bold rounded-lg hover:opacity-80 transition">
              Sargyt et
            </button>

            <button
              onClick={() => navigate('/')}
              className="w-full mt-2 py-3 bg-gray-100 text-gray-600 font-bold rounded-lg hover:bg-gray-200 transition"
            >
              Haryt saýlamagy dowam et
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartPage

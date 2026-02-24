// src/components/Header/Cart.tsx
// Zustand bilen cart sany görkezmek

import { useState } from 'react'
import { HiOutlineShoppingCart } from 'react-icons/hi'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../../store/useStore'

function Cart() {
  const navigate = useNavigate()
  const [isHover, setIsHover] = useState(false)
  const cartCount = useStore((s) => s.cartCount())  // Zustand-dan sany alýarys

  return (
    <div
      onClick={() => navigate('/cart')}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      style={{
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        padding: '0 10px',
        transition: 'all 0.3s ease',
        position: 'relative',
      }}
      title="Sebedim"
    >
      <HiOutlineShoppingCart
        size={28}
        style={{ color: isHover ? '#be2617' : 'white', transition: 'color 0.3s ease' }}
      />

      {/* Sany - diňe 0-dan uly bolsa görkezýär */}
      {cartCount > 0 && (
        <span
          style={{
            position: 'absolute',
            top: '-2px',
            right: '2px',
            backgroundColor: '#be2617',
            color: 'white',
            fontSize: '10px',
            fontWeight: 'bold',
            borderRadius: '50%',
            width: '18px',
            height: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px solid #232329',
          }}
        >
          {cartCount > 99 ? '99+' : cartCount}
        </span>
      )}
    </div>
  )
}

export default Cart

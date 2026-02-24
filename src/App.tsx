// src/App.tsx
// SearchPage route goşuldy

import { Route, Routes } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Header from './components/Header'
import Home from './components/Home'
import CartPage from './pages/CartPage'
import SearchPage from './pages/SearchPage'
import Footer from './components/Footer'
import Das from './pages/Das'
import About from './pages/About'
import Service from './pages/Service'

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div
        className="min-h-screen flex flex-col"
        style={{
          backgroundImage: "url('/src/assets/images/pattern.png')",
          backgroundRepeat: 'repeat',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          backgroundSize: 'auto',
        }}
      >
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/service" element={<Service />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/das" element={<Das />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  )
}

export default App

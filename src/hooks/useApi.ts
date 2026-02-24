// src/hooks/useApi.ts
// npm install @tanstack/react-query axios

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'

const API = 'http://localhost:8000/api' // ← öz backend URL-yňy ýaz

// ==================== AXIOS INSTANCE ====================
export const api = axios.create({ baseURL: API })

// Token-y her soraga goş
api.interceptors.request.use((config) => {
  const storage = localStorage.getItem('shop-storage')
  if (storage) {
    const { state } = JSON.parse(storage)
    if (state?.user?.token) {
      config.headers.Authorization = `Bearer ${state.user.token}`
    }
  }
  return config
})

// ==================== TYPES ====================
interface LoginPayload { phone?: string; email?: string; password: string }
interface RegisterPayload { name: string; phone?: string; email?: string; password: string }

// ==================== CATEGORY ====================
export const useCategories = () =>
  useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data } = await api.get('/categories')
      return data
    },
    staleTime: 1000 * 60 * 5, // 5 minut cache
  })

// ==================== PRODUCTS ====================
export const useProducts = (params?: { category?: number; page?: number; search?: string }) =>
  useQuery({
    queryKey: ['products', params],
    queryFn: async () => {
      const { data } = await api.get('/products', { params })
      return data
    },
    staleTime: 1000 * 60 * 2,
  })

export const useProduct = (id: number) =>
  useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      const { data } = await api.get(`/products/${id}`)
      return data
    },
    enabled: !!id,
  })

// ==================== AUTH ====================
export const useLogin = () => {
  return useMutation({
    mutationFn: async (payload: LoginPayload) => {
      const { data } = await api.post('/auth/login', payload)
      return data // { user: {...}, token: "..." }
    },
  })
}

export const useRegister = () => {
  return useMutation({
    mutationFn: async (payload: RegisterPayload) => {
      const { data } = await api.post('/auth/register', payload)
      return data
    },
  })
}

// ==================== SEARCH ====================
export const useSearch = (keyword: string) =>
  useQuery({
    queryKey: ['search', keyword],
    queryFn: async () => {
      const { data } = await api.get('/products/search', { params: { q: keyword } })
      return data
    },
    enabled: keyword.length > 1, // 2+ harp bolanda gözleg başlar
    staleTime: 1000 * 30,
  })
